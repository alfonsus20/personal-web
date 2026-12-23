/** "Jan 2023" + "Apr 2023" -> "Jan to Apr 2023". */
export const formatPeriod = (startDate: string, endDate?: string) => {
  if (!endDate) return `${startDate} to present`;

  const [startMonth, startYear] = startDate.split(" ");
  const endYear = endDate.split(" ")[1];

  return startYear === endYear
    ? `${startMonth} to ${endDate}`
    : `${startDate} to ${endDate}`;
};
