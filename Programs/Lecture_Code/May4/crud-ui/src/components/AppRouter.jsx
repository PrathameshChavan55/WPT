import { Route, Routes } from 'react-router-dom'
import Home from '../features/home/Home'
import StudentRegister from '../features/Student-registration/StudentRegister'
import StudentList from '../features/student-list/StudentList'

const AppRouter = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/register' element={<StudentRegister/>}/>
      <Route path='/list' element={<StudentList/>}/>
    </Routes>
  )
}

export default AppRouter
