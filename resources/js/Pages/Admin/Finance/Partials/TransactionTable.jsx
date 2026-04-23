import TransactionRow from './TransactionRow';

export default function TransactionTable({ transactions, onEdit }) {
    return (
        <div className="bg-white rounded-[3.5rem] border border-neutral-100 overflow-hidden shadow-2xl shadow-[#064E3B]/5">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-neutral-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 border-b border-neutral-50">
                        <th className="px-10 py-8">Account & Tenant</th>
                        <th className="px-10 py-8">Billing Period</th>
                        <th className="px-10 py-8">Amount</th>
                        <th className="px-10 py-8">Proof</th>
                        <th className="px-10 py-8">Status</th>
                        <th className="px-10 py-8 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                    {transactions && transactions.length > 0 ? (
                        transactions.map((tx) => (
                            <TransactionRow key={tx.id} tx={tx} onEdit={onEdit} />
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="px-10 py-32 text-center space-y-6 bg-neutral-50/20">
                                <div className="text-neutral-200 text-7xl font-thin select-none">∅</div>
                                <p className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.5em] italic">No Transactions Requiring Attention</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
