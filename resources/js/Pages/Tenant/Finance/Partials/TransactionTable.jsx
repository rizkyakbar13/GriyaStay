import TransactionRow from './TransactionRow';

export default function TransactionTable({ transactions }) {
    return (
        <div className="bg-white rounded-[3.5rem] border border-neutral-100 overflow-hidden shadow-2xl shadow-[#064E3B]/5">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-neutral-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 border-b border-neutral-50">
                        <th className="px-10 py-10">Billing Period</th>
                        <th className="px-10 py-10">Total Amount</th>
                        <th className="px-10 py-10">Verification</th>
                        <th className="px-10 py-10 text-right">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions && transactions.length > 0 ? (
                        transactions.map((tx) => (
                            <TransactionRow key={tx.id} tx={tx} />
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="px-10 py-40 text-center space-y-8 bg-neutral-50/20">
                                <div className="text-neutral-200 text-8xl font-thin select-none">∅</div>
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.5em] italic">No Transactions Found</p>
                                    <p className="text-neutral-300 text-sm font-medium">Your financial history will appear here once billing is generated.</p>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
