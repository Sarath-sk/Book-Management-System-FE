import "./Table.css"

const Table = ({columns, data, actions}) =>{
    return(
        <div className="table-wrapper">
            <table className="reusable-table">
                <thead>
                    <tr>
                        {columns.map((col)=>(
                            <th key={col.key}>{col.label}</th>
                        ))}
                        {actions && <th>Actions</th>}
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length+1} className="empty-cell">
                                No data available
                            </td>
                        </tr>
                    ):(
                        data.map((row, index)=>(
                            <tr key={row._id || index}>
                                {columns.map((col)=>(
                                    <td key={col.key}>
                                        {col.render
                                        ? col.render(row[col.key], row)
                                        : row[col.key]}
                                    </td>
                                ))}
                                {actions && <td>{actions(row)}</td>}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default Table;