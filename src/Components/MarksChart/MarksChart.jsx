import React, { use } from 'react';
import { Bar, BarChart, Line, Tooltip, XAxis, YAxis } from 'recharts';

const MarksChart = ({marksPromiss}) => {
    const marksDataRes = use(marksPromiss);
    const marksData = marksDataRes.data;
    // console.log(marksData)
    // data processing for the chart
    const marksChartData = marksData.map(studentData =>{
        const student={
            id: studentData.studentId,
            name: studentData.name,
            physics: studentData.marks.physics,
            chemistry: studentData.marks.chemistry,
            math: studentData.marks.math
        }
        const avg = (student.physics + student.chemistry + student.math) / 3;
        student.avg = avg
        return student
    })
    console.log(marksChartData)
    return (
        <div className='mt-20'>
            <BarChart width={1000} height={300} data={marksChartData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Bar dataKey="physics" fill='purple'></Bar>
                <Bar dataKey="chemistry" fill='green'></Bar>
                <Bar dataKey="math" fill='red'></Bar>
                <Bar dataKey="avg" fill='blue'></Bar>

                <Tooltip></Tooltip>

            </BarChart>
        </div>
    );
};

export default MarksChart;