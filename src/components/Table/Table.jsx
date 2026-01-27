import { useMemo, useState } from "react";
import "./Table.css"

const Table = ({columns, data, actions}) =>{
    const [sortConfig, setSortConfig] = useState({key: null, direction: 'asc'});


    const sortedData = useMemo(()=>{
        let sortableItems = [...data];

        if(sortConfig.key !== null){
            sortableItems.sort((a, b)=>{
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                if(aValue < bValue){
                    return sortConfig.direction === 'asc'?-1:1;
                }

                if(aValue > bValue){
                    return sortConfig.direction === 'asc'?1:-1;
                }

                return 0;
            });
        }
        return sortableItems;
    }, [data, sortConfig]);


    const handleSort = (key) =>{
        let direction = 'asc';
        if(sortConfig.key === key && sortConfig.direction === 'asc'){
            direction='desc';
        }
        setSortConfig({key, direction});
    }


    return(
        <div className="table-wrapper">
            <table className="reusable-table">
                <thead>
                    <tr>
                        {columns.map((col)=>(
                            // <th key={col.key}>{col.label}</th>
                            <th key={col.key} onClick={()=>handleSort(col.key)} className="sortable-header">
                                <div className="header-content">
                                    {col.label}
                                    <span className="sort-icon">
                                        {sortConfig.key === col.key ? (sortConfig.direction==='asc'?"🔼":"🔽"):"↕️"}
                                    </span>
                                </div>
                            </th>
                        ))}
                        {actions && <th>Actions</th>}
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length+(actions?1:0)} className="empty-cell">
                                No data available
                            </td>
                        </tr>
                    ):(
                        sortedData.map((row, index)=>(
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