import {React, useEffect, useState} from "react"
import { Box, Button, Typography } from '@mui/material'
import MyDatePicker from "./Forms/MyDatePicker"
import MyTextFields from "./Forms/MyTextField"
import MyMultilineTextFields from "./Forms/MyMultiLineField"
import MySelectFields from "./Forms/MySelectFiled"
import { useForm } from "react-hook-form"
import AxiosInstance from "./Axios"
import Dayjs from "dayjs"
import { useNavigate, useParams } from "react-router-dom"
import MyMultiSelectField from "./Forms/MyMultiSelect"




const Edit = () => {
    const MyParam = useParams()
    const MyId = MyParam.id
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
        
        })
        AxiosInstance.get(`employees/`).then((res) => {
            setEmployees(res.data)
            console.log(res.data)   
        })
        AxiosInstance.get(`project/${MyId}`).then((res) => {
            console.log(res.data)
            setValue('name',res.data.name)
            setValue('status',res.data.status)
            setValue('employees',res.data.employees)
            setValue('projectmanager',res.data.projectmanager)
            setValue('comment',res.data.comment)
            setValue('start_date',Dayjs(res.data.start_date))
            setValue('end_date',Dayjs(res.data.end_date))
            setLoading(false)
        
        })

    }

    useEffect(() => {
        GetData();
    },[])
    
    const navigate = useNavigate()

    const defautValues = {
        name: "",
        comment: "",
        status: "",
    }
    const {handleSubmit, setValue, control} = useForm({defautValues:defautValues})
    const submission = (data) => {

    const StartDate = Dayjs(data.start_date["$d"]).format("YYYY-MM-DD")
    const EndDate = Dayjs(data.end_date["$d"]).format("YYYY-MM-DD")

    AxiosInstance.put(`project/${MyId}/`, {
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
                        Edit records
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
            </form> }
        </div>
    )
}

export default Edit