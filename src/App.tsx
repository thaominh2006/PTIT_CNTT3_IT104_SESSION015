import { Component } from 'react'
import Bai1 from './components/Bai1'
import Bai2 from './components/Bai2'
import Bai3 from './components/Bai3'
import Bai4 from './components/Bai4'
import StudentManagement from './components/Bai5/StudentManagement'
import Listpost from './components/Bai6/Listpost'
import Bai7 from './components/Bai7'
import Bai8 from './components/Bai8'

export default class App extends Component {
  render() {
    return (
      <div>
        <Bai1></Bai1>
        <hr />
        <Bai2></Bai2>
        <hr />
        <Bai3></Bai3>
        <hr />
        <Bai4></Bai4>
        <hr />
        <StudentManagement></StudentManagement>
        <hr />
        <Listpost></Listpost>
        <hr />
        <Bai7></Bai7>
        <hr />
        <Bai8></Bai8>
      </div>
    )
  }
}


