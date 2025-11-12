// FizzBuzz array
const fizzArr: string[] = [];
const fizzBuzz = (n: number) => {
  let index = 1;
  for (index; index <= n; index++) {
    if (index % 3 === 0 && index % 5 === 0) {
      fizzArr.push("FizzBuzz");
    } else if (index % 3 === 0) {
      fizzArr.push("Fizz");
    } else if (index % 5 === 0) {
      fizzArr.push("Buzz");
    } else {
      fizzArr.push(index.toString());
    }
  }
};
fizzBuzz(15);
console.log(fizzArr);

// 2
// Aggeregate
const testData = [
  {
    time: "2025-11-08T09:00:00Z",
    open: 1.1,
    high: 1.101,
    low: 1.099,
    close: 1.1005,
    volume: 90,
  },
  {
    time: "2025-11-08T09:01:00Z",
    open: 1.1005,
    high: 1.1015,
    low: 1.1,
    close: 1.101,
    volume: 85,
  },
  {
    time: "2025-11-08T09:02:00Z",
    open: 1.101,
    high: 1.102,
    low: 1.1005,
    close: 1.1015,
    volume: 95,
  },
  {
    time: "2025-11-08T09:03:00Z",
    open: 1.1015,
    high: 1.1025,
    low: 1.101,
    close: 1.102,
    volume: 100,
  },
  {
    time: "2025-11-08T09:04:00Z",
    open: 1.102,
    high: 1.1025,
    low: 1.1015,
    close: 1.1025,
    volume: 80,
  },

  {
    time: "2025-11-08T09:05:00Z",
    open: 1.1025,
    high: 1.103,
    low: 1.102,
    close: 1.1032,
    volume: 105,
  },
  {
    time: "2025-11-08T09:06:00Z",
    open: 1.1032,
    high: 1.1035,
    low: 1.1028,
    close: 1.1035,
    volume: 110,
  },
  {
    time: "2025-11-08T09:07:00Z",
    open: 1.1035,
    high: 1.104,
    low: 1.103,
    close: 1.1038,
    volume: 95,
  },
  {
    time: "2025-11-08T09:08:00Z",
    open: 1.1038,
    high: 1.1042,
    low: 1.1035,
    close: 1.104,
    volume: 100,
  },
  {
    time: "2025-11-08T09:09:00Z",
    open: 1.104,
    high: 1.1045,
    low: 1.1038,
    close: 1.1042,
    volume: 105,
  },

  {
    time: "2025-11-08T09:10:00Z",
    open: 1.1042,
    high: 1.1048,
    low: 1.104,
    close: 1.1047,
    volume: 120,
  },
  {
    time: "2025-11-08T09:11:00Z",
    open: 1.1047,
    high: 1.105,
    low: 1.1042,
    close: 1.1048,
    volume: 115,
  },
  {
    time: "2025-11-08T09:12:00Z",
    open: 1.1048,
    high: 1.1052,
    low: 1.1045,
    close: 1.105,
    volume: 110,
  },
  {
    time: "2025-11-08T09:13:00Z",
    open: 1.105,
    high: 1.1055,
    low: 1.1048,
    close: 1.1052,
    volume: 100,
  },
  {
    time: "2025-11-08T09:14:00Z",
    open: 1.1052,
    high: 1.1058,
    low: 1.105,
    close: 1.1055,
    volume: 105,
  },
];

interface AggregatedCandle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  partial?: boolean;
}
function filterByMinutes(data: any[], minutes: number) {
  // Tested with unsorted data and saw inconsistency i'll assume all data would always be sorted if not i uncomment this
  // data.sort((a, b) => new Date(a.time) - new Date(b.time));

  const result: AggregatedCandle[] = [];
  let startIndex = 0;

  while (startIndex < data.length) {
    const startTime = new Date(data[startIndex].time);
    const endTime = new Date(startTime.getTime() + minutes * 60 * 1000);

    const group = data.filter((item) => {
      const itemTime = new Date(item.time);
      return itemTime >= startTime && itemTime < endTime;
    });

    if (group.length > 0) {
      const dataToPush = {
        time: group[0].time,
        open: group[0].open,
        high: Math.max(...group.map((i) => i.high)),
        low: Math.min(...group.map((i) => i.low)),
        close: group[group.length - 1].close,
        volume: group.reduce((sum, i) => sum + i.volume, 0),
        // grouped: group.length,
      };

      result.push(dataToPush);
    }
    // the one is to prevent break
    startIndex += group.length || 1;
  }

  return result;
}

const test = filterByMinutes(testData, 11);
console.log(test);
