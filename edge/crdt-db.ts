// SQLiteベースのCRDT-DBスタブ
export class CRDTDB {
  constructor(private dbPath: string) {}
  async connect() {
    // SQLite接続スタブ
    return true;
  }
  // CRDT操作スタブ
  async merge() {}
}
