//统一管理数据来源（以后可以接后端）
export async function loadJobData(fileName) {
  const res = await fetch(`/data/${fileName}`);
  return await res.json();
}