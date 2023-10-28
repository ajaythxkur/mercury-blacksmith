import React from "react";

export default function ApplicationTable() {
    return (
        <>
            <div className="table-responsive">
                <table className="table">
                    <thead>
                        <tr>
                            <th>
                                Project Name
                            </th>
                            <th>
                                chain
                            </th>
                            <th>
                                Number of spots
                            </th>
                        </tr>
                    </thead>
                </table>
            </div>
        </>
    )
}