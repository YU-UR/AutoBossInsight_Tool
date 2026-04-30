export default function CompareTable({ dataA, dataB }) {
  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>指标</th>
          <th>数据A</th>
          <th>数据B</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>岗位数量</td>
          <td>{dataA.jobs}</td>
          <td>{dataB.jobs}</td>
        </tr>

        <tr>
          <td>平均薪资</td>
          <td>{dataA.salary}</td>
          <td>{dataB.salary}</td>
        </tr>

        <tr>
          <td>技能种类</td>
          <td>{dataA.skills}</td>
          <td>{dataB.skills}</td>
        </tr>
      </tbody>
    </table>
  );
}