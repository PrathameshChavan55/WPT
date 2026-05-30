import { Route, Routes } from 'react-router-dom'
import Home from '../features/home/Home'
import StudentRegister from '../features/Student-registration/StudentRegister'
import StudentList from '../features/student-list/StudentList'
import UpdateStudent from '../update-student/UpdateStudent'
import Login from '../features/Login/login'

const AppRouter = () => {
  return (
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/register' element={<StudentRegister/>}/>
      <Route path='/list' element={<StudentList/>}/>
      <Route path='/edit-student/:id' element={<UpdateStudent/>} />
    </Routes>
  )
}

export default AppRouter
