import React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

const resultsData = [
    {
        "studentId": "S001",
        "name": "Rahim Ahmed",
        "physics": 85,
        "chemistry": 78,
        "math": 92
    },
    {
        "studentId": "S002",
        "name": "Karim Hasan",
        "physics": 76,
        "chemistry": 88,
        "math": 81
    },
    {
        "studentId": "S003",
        "name": "Nusrat Jahan",
        "physics": 90,
        "chemistry": 84,
        "math": 87
    },
    {
        "studentId": "S004",
        "name": "Siam Hossain",
        "physics": 68,
        "chemistry": 72,
        "math": 75
    },
    {
        "studentId": "S005",
        "name": "Tania Akter",
        "physics": 95,
        "chemistry": 91,
        "math": 94
    },
    {
        "studentId": "S006",
        "name": "Fahim Rahman",
        "physics": 82,
        "chemistry": 79,
        "math": 85
    },
    {
        "studentId": "S007",
        "name": "Mehedi Hasan",
        "physics": 74,
        "chemistry": 69,
        "math": 80
    },
    {
        "studentId": "S008",
        "name": "Jannat Islam",
        "physics": 88,
        "chemistry": 86,
        "math": 90
    },
    {
        "studentId": "S009",
        "name": "Arif Khan",
        "physics": 79,
        "chemistry": 83,
        "math": 77
    },
    {
        "studentId": "S010",
        "name": "Sumaiya Rahman",
        "physics": 92,
        "chemistry": 89,
        "math": 93
    }
]


const ResultsChard = () => {
    return (
        <div className='mt-20'>
            <LineChart width={1000} height={500} data={resultsData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Tooltip>
                    <Line dataKey="chemistry" stroke='red'></Line>
                    <Line dataKey="physics" stroke='blue'></Line>
                    <Line dataKey="math" stroke='green'></Line>
                </Tooltip>
                <Line dataKey="chemistry" stroke='red'></Line>
                <Line dataKey="physics" stroke='blue'></Line>
                <Line dataKey="math" stroke='green'></Line>
            </LineChart>

            <BarChart data={resultsData} width={1000} height={500} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3"></CartesianGrid>
                <XAxis dataKey="name"></XAxis>
                <Tooltip></Tooltip>
                <Legend></Legend>
                <Bar dataKey="math" fill='red'></Bar>
                <Bar dataKey="physics" fill='blue'></Bar>
                <Bar dataKey="chemistry" fill='green'></Bar>
            </BarChart>

           

        </div>
    );
};

export default ResultsChard;