import {React, useState, useEffect} from "react"
import { Box, Button, Typography } from '@mui/material'
import MyDatePicker from "./Forms/MyDatePicker"
import MyTextFields from "./Forms/MyTextField"
import MyMultilineTextFields from "./Forms/MyMultiLineField"
import MySelectFields from "./Forms/MySelectFiled"
import { useForm } from "react-hook-form"
import AxiosInstance from "./Axios"
import Dayjs from "dayjs"
import { useNavigate } from "react-router-dom"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import MyMultiSelectField from "./Forms/MyMultiSelect"


const Create = () => {

    const [projectmanager,setprojectmanager] = useState()
    const [employees,setEmployees] = useState()
    const [loading,setLoading] = useState(true)

    const hardcoded_options = [
        {id:'', name:'None'},
        {id:'Open', name:'Open'},
        {id:'In progress', name:'In progress'},
        {id:'Completed', name:'Completed'},
    ]

    const GetData = () => {
        AxiosInstance.get(`projectmanager/`).then((res) => {
            setprojectmanager(res.data)
            console.log(res.data)
        });

        AxiosInstance.get(`employees/`).then((res) => {
            setEmployees(res.data)
            console.log(res.data)
            setLoading(false)   
        })

    }

    useEffect(() => {
        GetData();
    },[])

    const navigate = useNavigate()
    const defaultValues = {
        name: "",
        comment: "",
        status: "",
        start_date: null,
        end_date: null,
    }

    const schema = yup
    .object({
        name: yup.string().required('Name is a required field'),
        projectmanager: yup.string().required('Project Manager is a required field'),
        status: yup.string().required('Status is a required field'),
        employees: yup.array().min(1, 'Pick atleast one from yhe list'),
        comment: yup.string(),
        start_date: yup.date().required('Start Date is a required field'),
        end_date: yup.date().required('End Date is a required field').min(yup.ref('start_date'),'The end date can not be before start date.'),
    })
    .required()

    const {handleSubmit, control} = useForm({defaultValues:defaultValues, resolver: yupResolver(schema)})
    const submission = (data) => {

    const StartDate = Dayjs(data.start_date["$d"]).format("YYYY-MM-DD")
    const EndDate = Dayjs(data.end_date["$d"]).format("YYYY-MM-DD")

    AxiosInstance.post(`project/`, {
        name: data.name,
        projectmanager: data.projectmanager,
        employees: data.employees,
        comment: data.comment,
        status: data.status,
        start_date: StartDate,
        end_date: EndDate,
    })

    .then((res) => {
        navigate(`/`)
    })
   
}
    return(
        <div>
            { loading ? <p>Loading Data.....</p> :
            <form onSubmit={handleSubmit(submission)}>
                <Box sx={{display:'flex', justifyContent:'space-between',width:'100%', backgroundColor:'#00003f', marginBottom:'10px'}}>
                    <Typography sx={{marginLeft:'20px', color:'#fff'}}>
                        Create records
                    </Typography>

                </Box>
                <Box sx={{display:'flex', justifyContent:'space-between',width:'100%', boxShadow:3, padding:4, flexDirection:'column'}}>
                    <Box sx={{display:'flex', justifyContent:'space-around', marginBottom:'40px'}}>
                        <MyTextFields
                            lable="Name"
                            name="name"
                            control={control}
                            placeholder="Provide a project Name"
                            width="30%"
                        />
                        <MyDatePicker
                            lable="Start_date"
                            name="start_date"
                            control={control}
                            width="30%"
                        />
                        <MyDatePicker
                            lable="End_date"
                            name="end_date"
                            control={control}
                            width="30%"
                        />
                    </Box>
                    <Box sx={{display:'flex', justifyContent:'space-around'}}>
                        <MyMultilineTextFields
                            lable="Comments"
                            name="comment"
                            control={control}
                            placeholder="Add Comments"
                            width="30%"
                        />
                        <MySelectFields
                            lable="Status"
                            name="status"
                            control={control}
                            width="30%"
                            options={hardcoded_options}
                        />
                        
                        <MySelectFields
                            lable="Project Manager"
                            name="projectmanager"
                            control={control}
                            width="30%"
                            options={projectmanager}
                        />
                        
                    </Box>
                    <Box sx={{display:'flex', justifyContent:'space-around', marginTop:'40px'}}>
                        <MyMultiSelectField
                            lable="Employees"
                            name="employees"
                            control={control}
                            width="30%"
                            options={employees}
                        />
                    </Box>
                    <Box sx={{display:'flex', justifyContent:'start', marginTop:'40px'}}>
                        <Button variant="contained" type="submit" sx={{width:'30%'}}>
                            Submit
                        </Button>
                    </Box>
                </Box>
            </form>}
        </div>
    )
}

export default Create