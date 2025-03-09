import React, { Fragment, useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Pagination from 'rc-pagination';
import 'rc-pagination/assets/index.css';
import { Icon } from '@iconify/react';
import dayjs from 'dayjs';
import { JSONTree } from 'react-json-tree';

function ServerLogTable({ logs, isLoading, totalLogs, currentPage, setCurrentPage }) {
  const dispatch = useDispatch();

  const [expandedRow, setExpandedRow] = useState(null);

  const toggleRow = index => {
    setExpandedRow(expandedRow === index ? null : index);
  };

  useEffect(() => {});
  return (
    <>
      <div className="border-2 rounded-md shadow-md p-5">
        <table className="user-table table-auto w-full border-collapse border mt-5 text-left">
          <thead>
            <tr className="text-center">
              <th>API Path</th>
              <th>Message</th>
              <th>User</th>
              <th>Code</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={5} align="center">
                  <Icon icon="gg:spinner" className="animate-spin text-4xl" />
                </td>
              </tr>
            )}
            {!isLoading &&
              logs.map((el, index) => {
                const localTime = dayjs.utc(el.createdAt).local();
                const formattedTime = localTime.format('YYYY-MM-DD HH:mm:ss');
                return (
                  <React.Fragment key={index}>
                    <tr className="text-center cursor-pointer hover:bg-gray-100" onClick={() => toggleRow(index)}>
                      <td className={'text-left'}>{el.path}</td>
                      <td>
                        <div className="flex items-center justify-between w-full">
                          {el.response.message}
                          <Icon
                            icon={expandedRow === index ? 'mdi:chevron-up' : 'mdi:chevron-down'}
                            className="text-xl"
                          />
                        </div>
                      </td>
                      <td>{el.userContext?.username}</td>
                      <td>{el.response?.statusCode}</td>
                      <td>{formattedTime}</td>
                    </tr>
                    {expandedRow === index && (
                      <tr>
                        <td colSpan={5} className="p-4 bg-gray-50">
                          <pre className="text-left whitespace-pre-wrap text-sm">
                            <JSONTree data={el.response} />
                          </pre>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
          </tbody>
        </table>
        <Pagination
          total={totalLogs}
          pageSize={20}
          current={currentPage}
          onChange={page => setCurrentPage(page)}
          locale="en"
          className="pagination my-5"
        />
      </div>
    </>
  );
}

export default ServerLogTable;
