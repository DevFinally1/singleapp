import { MapPin, MoreHorizontal } from 'lucide-react';

interface PunchEntry {
  label: string;
  time: string;
}

interface Absence {
  type: 'abono' | 'atestado';
  isPartial: boolean;
  startTime?: string;
  endTime?: string;
}

interface TimeRecord {
  date: string;
  justification: string;
  entries: PunchEntry[];
  exits: PunchEntry[];
  absence?: Absence;
}

interface TimeRecordsTableProps {
  period: string;
  totalRecords: number;
}

function generateTimeRecords(startDay: number, startMonth: number, startYear: number, totalDays: number): TimeRecord[] {
  const records: TimeRecord[] = [];
  const daysInMonth = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  if (startYear % 4 === 0 && (startYear % 100 !== 0 || startYear % 400 === 0)) {
    daysInMonth[2] = 29;
  }

  let currentDay = startDay;
  let currentMonth = startMonth;
  let currentYear = startYear;

  for (let i = 0; i < totalDays; i++) {
    const dateStr = `${String(currentDay).padStart(2, '0')}/${String(currentMonth).padStart(2, '0')}/${currentYear}`;
    const dayOfWeek = new Date(currentYear, currentMonth - 1, currentDay).getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    let record: TimeRecord;

    if (isWeekend) {
      record = {
        date: dateStr,
        justification: '',
        entries: [],
        exits: [],
      };
    } else {
      const hasAbsence = Math.random() < 0.12;

      if (hasAbsence) {
        const absenceType: 'abono' | 'atestado' = Math.random() < 0.5 ? 'abono' : 'atestado';
        const isPartial = Math.random() < 0.4;

        if (isPartial) {
          const startHour = 14;
          const endHour = 16;
          const startTime = `${String(startHour).padStart(2, '0')}:00`;
          const endTime = `${String(endHour).padStart(2, '0')}:00`;

          const entryHour = 7 + Math.floor(Math.random() * 2);
          const entryMinute = Math.floor(Math.random() * 60);

          record = {
            date: dateStr,
            justification: '',
            entries: [{ label: 'Entrada 1', time: `${String(entryHour).padStart(2, '0')}:${String(entryMinute).padStart(2, '0')}` }],
            exits: [{ label: 'Saída 1', time: startTime }],
            absence: {
              type: absenceType,
              isPartial: true,
              startTime,
              endTime,
            },
          };
        } else {
          record = {
            date: dateStr,
            justification: '',
            entries: [],
            exits: [],
            absence: {
              type: absenceType,
              isPartial: false,
            },
          };
        }
      } else {
        const randomType = Math.floor(Math.random() * 3);

        if (randomType === 0) {
          const entryHour = 7 + Math.floor(Math.random() * 2);
          const entryMinute = Math.floor(Math.random() * 60);
          const exitHour = 16 + Math.floor(Math.random() * 2);
          const exitMinute = Math.floor(Math.random() * 60);

          record = {
            date: dateStr,
            justification: '',
            entries: [{ label: 'Entrada 1', time: `${String(entryHour).padStart(2, '0')}:${String(entryMinute).padStart(2, '0')}` }],
            exits: [{ label: 'Saída 1', time: `${String(exitHour).padStart(2, '0')}:${String(exitMinute).padStart(2, '0')}` }],
          };
        } else if (randomType === 1) {
          const entry1Hour = 7 + Math.floor(Math.random() * 2);
          const entry1Minute = Math.floor(Math.random() * 60);
          const exit1Hour = 12;
          const exit1Minute = Math.floor(Math.random() * 20);
          const entry2Hour = 13;
          const entry2Minute = Math.floor(Math.random() * 10);
          const exit2Hour = 17;
          const exit2Minute = Math.floor(Math.random() * 60);

          record = {
            date: dateStr,
            justification: '',
            entries: [
              { label: 'Entrada 1', time: `${String(entry1Hour).padStart(2, '0')}:${String(entry1Minute).padStart(2, '0')}` },
              { label: 'Entrada 2', time: `${String(entry2Hour).padStart(2, '0')}:${String(entry2Minute).padStart(2, '0')}` },
            ],
            exits: [
              { label: 'Saída 1', time: `${String(exit1Hour).padStart(2, '0')}:${String(exit1Minute).padStart(2, '0')}` },
              { label: 'Saída 2', time: `${String(exit2Hour).padStart(2, '0')}:${String(exit2Minute).padStart(2, '0')}` },
            ],
          };
        } else {
          record = {
            date: dateStr,
            justification: '',
            entries: [],
            exits: [],
          };
        }
      }
    }

    records.push(record);

    currentDay++;
    if (currentDay > daysInMonth[currentMonth]) {
      currentDay = 1;
      currentMonth++;
      if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
      }
    }
  }

  return records.reverse();
}

function getRecordsForPeriod(period: string): TimeRecord[] {
  if (period === 'current') {
    return generateTimeRecords(21, 1, 2026, 31);
  } else if (period === 'previous') {
    return generateTimeRecords(21, 12, 2025, 31);
  } else {
    return generateTimeRecords(21, 11, 2025, 30);
  }
}

function AbsenceLabel({ absence }: { absence: Absence }) {
  const label = absence.type === 'abono' ? 'Abono' : 'Atestado Médico';

  if (absence.isPartial && absence.startTime && absence.endTime) {
    const ariaLabel = `${label} parcial das ${absence.startTime.replace(':', ' horas e ')} às ${absence.endTime.replace(':', ' horas')}`;

    return (
      <span className="text-[13px] text-gray-700 font-medium" aria-label={ariaLabel}>
        {label} (
        <time dateTime={absence.startTime}>{absence.startTime}</time>
        &ndash;
        <time dateTime={absence.endTime}>{absence.endTime}</time>
        )
      </span>
    );
  }

  const ariaLabel = absence.type === 'abono'
    ? 'Dia totalmente abonado'
    : 'Dia totalmente abonado por atestado médico';

  return (
    <span className="text-[13px] text-gray-700 font-medium" aria-label={ariaLabel}>
      {label}
    </span>
  );
}

function Pagination({ shown, total }: { shown: number; total: number }) {
  return (
    <div className="px-5 py-3 border-t border-gray-200/60">
      <p className="text-[13px] text-gray-500">
        Exibindo <span className="font-medium text-gray-700">1&ndash;{shown}</span> de{' '}
        <span className="font-medium text-gray-700">{total}</span> registros
      </p>
    </div>
  );
}

function MobileRecordCard({ record }: { record: TimeRecord }) {
  const isEmpty = record.entries.length === 0 && record.exits.length === 0 && !record.absence;
  const hasAbsence = !!record.absence;

  return (
    <div className={`p-4 border-b border-gray-100 ${isEmpty ? 'bg-gray-50/40' : 'bg-white'}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className={`text-sm font-semibold tabular-nums ${isEmpty && !record.absence ? 'text-gray-400' : 'text-gray-800'}`}>
            {record.date}
          </span>
          {record.absence && (
            <div className="mt-1">
              <AbsenceLabel absence={record.absence} />
            </div>
          )}
        </div>
        {(record.entries.length > 0 || record.exits.length > 0 || hasAbsence) && (
          <button
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
            aria-label={`Ações para ${record.date}`}
          >
            <MoreHorizontal size={16} />
          </button>
        )}
      </div>

      {!isEmpty && (
        <div className="space-y-3">
          {record.entries.length > 0 && (
            <div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Entradas</span>
              <div className="flex flex-col gap-1.5 mt-1.5">
                {record.entries.map((entry, i) => (
                  <div key={i} className="flex items-center gap-2 text-[13px]">
                    <MapPin size={13} className="text-emerald-500 flex-shrink-0" aria-hidden="true" />
                    <span className="text-gray-500">{entry.label}:</span>
                    <span className="font-medium text-gray-800 tabular-nums">{entry.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {record.exits.length > 0 && (
            <div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Saídas</span>
              <div className="flex flex-col gap-1.5 mt-1.5">
                {record.exits.map((exit, i) => (
                  <div key={i} className="flex items-center gap-2 text-[13px]">
                    <MapPin size={13} className="text-blue-500 flex-shrink-0" aria-hidden="true" />
                    <span className="text-gray-500">{exit.label}:</span>
                    <span className="font-medium text-gray-800 tabular-nums">{exit.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {isEmpty && !record.absence && (
        <p className="text-[13px] text-gray-400">Sem registros</p>
      )}
    </div>
  );
}

export default function TimeRecordsTable({ period, totalRecords }: TimeRecordsTableProps) {
  const records = getRecordsForPeriod(period);

  return (
    <div className="bg-white rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.04)] border border-gray-100/80 overflow-hidden">
      <div className="md:hidden">
        {records.map((record, index) => (
          <MobileRecordCard key={index} record={record} />
        ))}
      </div>

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full" role="table" aria-label="Tabela de registros de ponto">
          <thead>
            <tr className="bg-brand-700">
              <th scope="col" className="text-left px-5 py-3 text-[13px] font-medium text-white w-[120px]">
                Data
              </th>
              <th scope="col" className="text-left px-5 py-3 text-[13px] font-medium text-white">
                Justificativa
              </th>
              <th scope="col" className="text-left px-5 py-3 text-[13px] font-medium text-white">
                Entradas
              </th>
              <th scope="col" className="text-left px-5 py-3 text-[13px] font-medium text-white">
                Saídas
              </th>
              <th scope="col" className="px-5 py-3 w-[60px]">
                <span className="sr-only">Ações</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {records.map((record, index) => {
              const isEmpty = record.entries.length === 0 && record.exits.length === 0 && !record.absence;
              const hasAbsence = !!record.absence;

              return (
                <tr
                  key={index}
                  className={`transition-colors ${
                    isEmpty ? 'bg-gray-50/40' : 'hover:bg-brand-50/30'
                  }`}
                >
                  <td className="px-5 py-3.5 text-[13px]">
                    <span className={`font-medium tabular-nums ${isEmpty && !record.absence ? 'text-gray-400' : 'text-gray-800'}`}>
                      {record.date}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[13px]">
                    {record.absence ? (
                      <AbsenceLabel absence={record.absence} />
                    ) : record.justification ? (
                      <span className="text-gray-500">{record.justification}</span>
                    ) : isEmpty ? (
                      <span className="text-gray-400">-</span>
                    ) : null}
                  </td>
                  <td className="px-5 py-3.5">
                    {record.entries.length === 0 ? (
                      <span className="text-[13px] text-gray-400">-</span>
                    ) : (
                      <div className="flex flex-col gap-1.5">
                        {record.entries.map((entry, i) => (
                          <div key={i} className="flex items-center gap-2 text-[13px]">
                            <MapPin size={13} className="text-emerald-500 flex-shrink-0" aria-hidden="true" />
                            <span className="text-gray-500">{entry.label}:</span>
                            <span className="font-medium text-gray-800 tabular-nums">{entry.time}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    {record.exits.length === 0 ? (
                      <span className="text-[13px] text-gray-400">-</span>
                    ) : (
                      <div className="flex flex-col gap-1.5">
                        {record.exits.map((exit, i) => (
                          <div key={i} className="flex items-center gap-2 text-[13px]">
                            <MapPin size={13} className="text-blue-500 flex-shrink-0" aria-hidden="true" />
                            <span className="text-gray-500">{exit.label}:</span>
                            <span className="font-medium text-gray-800 tabular-nums">{exit.time}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    {(record.entries.length > 0 || record.exits.length > 0 || hasAbsence) && (
                      <button
                        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
                        aria-label={`Ações para ${record.date}`}
                      >
                        <MoreHorizontal size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Pagination shown={records.length} total={totalRecords} />
    </div>
  );
}
