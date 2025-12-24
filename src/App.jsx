import React from 'react'
import Array_assign from './components/Array_assign.jsx';
import Array_assign2 from './components/Array_assign2.jsx';
import Array_assign3 from './components/Array_assign3.jsx';
import Array_assign4 from './components/Array_assign4.jsx';
import Custom_hook2 from './components/Custom_hook2.jsx';
import Chiild_Parent from './components/Child_Parent_assign.jsx';
import SearchAPI_assign2 from './components/SearchAPI_assign2.jsx';
import Update_nestedObject from './components/24_12_Assign/Update_nestedObject.jsx';
import Toggle_Assign from './components/24_12_Assign/Toggle_Assign.jsx';
import Prevent_render from './components/24_12_Assign/Prevent_render.jsx';


const App = () => {
  return (
    <>
    <div>
      <Array_assign />
      <Array_assign2 />
      <Array_assign3 />
      <Array_assign4 />

      <br/>
      <Custom_hook2/>
      <Chiild_Parent />
      <SearchAPI_assign2/>
      <Update_nestedObject/>
      <Toggle_Assign/>
      <Prevent_render/>
    </div>
    </>
  )
}

export default App