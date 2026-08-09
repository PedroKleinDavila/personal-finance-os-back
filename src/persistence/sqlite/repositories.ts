import type { DatabaseSync } from "node:sqlite";
import type {
  AccountRepository,
  CardRepository,
  SyncStateRepository,
  TransactionRepository
} from "../../domain/repositories.js";
import type { Account, Card, SyncState, Transaction } from "../../domain/contracts.js";

function mapAccount(row: Record<string, unknown>): Account {
  return {
    id: String(row.id),
    providerAccountId: row.provider_account_id ? String(row.provider_account_id) : null,
    institutionName: String(row.institution_name),
    name: String(row.name),
    type: row.type as Account["type"],
    balanceInCents: Number(row.balance_in_cents),
    currency: row.currency as Account["currency"],
    updatedAt: String(row.updated_at)
  };
}

function mapCard(row: Record<string, unknown>): Card {
  return {
    id: String(row.id),
    accountId: String(row.account_id),
    providerCardId: row.provider_card_id ? String(row.provider_card_id) : null,
    name: String(row.name),
    lastFourDigits: row.last_four_digits ? String(row.last_four_digits) : null,
    closingDay: row.closing_day === null || row.closing_day === undefined ? null : Number(row.closing_day),
    dueDay: row.due_day === null || row.due_day === undefined ? null : Number(row.due_day),
    openBillInCents:
      row.open_bill_in_cents === null || row.open_bill_in_cents === undefined ? null : Number(row.open_bill_in_cents),
    currency: row.currency as Card["currency"],
    updatedAt: String(row.updated_at)
  };
}

function mapTransaction(row: Record<string, unknown>): Transaction {
  return {
    id: String(row.id),
    accountId: String(row.account_id),
    cardId: row.card_id ? String(row.card_id) : null,
    providerTransactionId: row.provider_transaction_id ? String(row.provider_transaction_id) : null,
    description: String(row.description),
    categoryId: row.category_id ? String(row.category_id) : null,
    kind: row.kind as Transaction["kind"],
    amountInCents: Number(row.amount_in_cents),
    bookedAt: String(row.booked_at),
    createdAt: String(row.created_at)
  };
}

function mapSyncState(row: Record<string, unknown>): SyncState {
  return {
    id: String(row.id),
    provider: row.provider as SyncState["provider"],
    status: row.status as SyncState["status"],
    cursor: row.cursor ? String(row.cursor) : null,
    lastRunAt: row.last_run_at ? String(row.last_run_at) : null,
    updatedAt: String(row.updated_at)
  };
}

export class SqliteAccountRepository implements AccountRepository {
  public constructor(private readonly db: DatabaseSync) {}

  public upsert(account: Account): void {
    this.db.prepare(`
      INSERT INTO accounts (id, provider_account_id, institution_name, name, type, balance_in_cents, currency, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        provider_account_id = excluded.provider_account_id,
        institution_name = excluded.institution_name,
        name = excluded.name,
        type = excluded.type,
        balance_in_cents = excluded.balance_in_cents,
        currency = excluded.currency,
        updated_at = excluded.updated_at
    `).run(
      account.id,
      account.providerAccountId,
      account.institutionName,
      account.name,
      account.type,
      account.balanceInCents,
      account.currency,
      account.updatedAt
    );
  }

  public findById(id: string): Account | null {
    const row = this.db.prepare("SELECT * FROM accounts WHERE id = ?").get(id) as Record<string, unknown> | undefined;
    return row ? mapAccount(row) : null;
  }

  public list(): Account[] {
    const rows = this.db.prepare("SELECT * FROM accounts ORDER BY name ASC").all() as Record<string, unknown>[];
    return rows.map(mapAccount);
  }
}

export class SqliteCardRepository implements CardRepository {
  public constructor(private readonly db: DatabaseSync) {}

  public upsert(card: Card): void {
    this.db.prepare(`
      INSERT INTO cards (id, account_id, provider_card_id, name, last_four_digits, closing_day, due_day, open_bill_in_cents, currency, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        account_id = excluded.account_id,
        provider_card_id = excluded.provider_card_id,
        name = excluded.name,
        last_four_digits = excluded.last_four_digits,
        closing_day = excluded.closing_day,
        due_day = excluded.due_day,
        open_bill_in_cents = excluded.open_bill_in_cents,
        currency = excluded.currency,
        updated_at = excluded.updated_at
    `).run(
      card.id,
      card.accountId,
      card.providerCardId,
      card.name,
      card.lastFourDigits,
      card.closingDay,
      card.dueDay,
      card.openBillInCents,
      card.currency,
      card.updatedAt
    );
  }

  public findById(id: string): Card | null {
    const row = this.db.prepare("SELECT * FROM cards WHERE id = ?").get(id) as Record<string, unknown> | undefined;
    return row ? mapCard(row) : null;
  }

  public listByAccountId(accountId: string): Card[] {
    const rows = this.db
      .prepare("SELECT * FROM cards WHERE account_id = ? ORDER BY name ASC")
      .all(accountId) as Record<string, unknown>[];

    return rows.map(mapCard);
  }
}

export class SqliteTransactionRepository implements TransactionRepository {
  public constructor(private readonly db: DatabaseSync) {}

  public upsert(transaction: Transaction): void {
    this.db.prepare(`
      INSERT INTO transactions (id, account_id, card_id, provider_transaction_id, description, category_id, kind, amount_in_cents, booked_at, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        account_id = excluded.account_id,
        card_id = excluded.card_id,
        provider_transaction_id = excluded.provider_transaction_id,
        description = excluded.description,
        category_id = excluded.category_id,
        kind = excluded.kind,
        amount_in_cents = excluded.amount_in_cents,
        booked_at = excluded.booked_at,
        created_at = excluded.created_at
    `).run(
      transaction.id,
      transaction.accountId,
      transaction.cardId,
      transaction.providerTransactionId,
      transaction.description,
      transaction.categoryId,
      transaction.kind,
      transaction.amountInCents,
      transaction.bookedAt,
      transaction.createdAt
    );
  }

  public listByAccountId(accountId: string): Transaction[] {
    const rows = this.db
      .prepare("SELECT * FROM transactions WHERE account_id = ? ORDER BY booked_at DESC")
      .all(accountId) as Record<string, unknown>[];

    return rows.map(mapTransaction);
  }
}

export class SqliteSyncStateRepository implements SyncStateRepository {
  public constructor(private readonly db: DatabaseSync) {}

  public upsert(syncState: SyncState): void {
    this.db.prepare(`
      INSERT INTO sync_state (id, provider, status, cursor, last_run_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(provider) DO UPDATE SET
        id = excluded.id,
        status = excluded.status,
        cursor = excluded.cursor,
        last_run_at = excluded.last_run_at,
        updated_at = excluded.updated_at
    `).run(
      syncState.id,
      syncState.provider,
      syncState.status,
      syncState.cursor,
      syncState.lastRunAt,
      syncState.updatedAt
    );
  }

  public findByProvider(provider: SyncState["provider"]): SyncState | null {
    const row = this.db
      .prepare("SELECT * FROM sync_state WHERE provider = ?")
      .get(provider) as Record<string, unknown> | undefined;

    return row ? mapSyncState(row) : null;
  }
}
