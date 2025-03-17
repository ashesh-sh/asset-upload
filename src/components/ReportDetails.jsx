import React from 'react';
import translateLang from '../config/locale';
import { Icon } from '@iconify/react';
function ReportDetails({ data, isLoading }) {
  return (
    <div>
      <table className="user-table table-auto w-full border-collapse border mt-5 text-left">
        <thead>
          <tr className="text-center">
            <th>{translateLang('start_date')}</th>
            <th>{translateLang('end_date')}</th>
            <th>{translateLang('username')}</th>
            <th>{translateLang('level')}</th>
            <th>{translateLang('total_recharged')}</th>
            <th>{translateLang('total_redeemed')}</th>
            <th>{translateLang('total_income')}</th>
            <th>{translateLang('holding')}</th>
          </tr>
        </thead>
        <tbody>
          {isLoading && (
            <td colSpan={8} align="center">
              <Icon icon="gg:spinner" className="animate-spin text-4xl" />
            </td>
          )}
          {!isLoading &&
            data.map((el, index) => {
              return (
                <tr className="text-center" key={index}>
                  <td>{el.startDate}</td>
                  <td>{el.endDate}</td>
                  <td>{el.username ?? el.account}</td>
                  <td>{el.level}</td>
                  <td>{el.totalRecharged ?? 0}</td>
                  <td>{el.totalRedeemed ?? 0}</td>
                  <td>{el.totalIncome ?? 0}</td>
                  <td>{el.holding?.toFixed(2)}%</td>
                </tr>
              );
            })}
        </tbody>
      </table>
      {/* <Pagination
        total={totalUsers}
        pageSize={20}
        current={currentPage}
        onChange={(page) => setCurrentPage(page)}
        locale="en"
        className="pagination my-5"
      /> */}
    </div>
  );
}

export default ReportDetails;
