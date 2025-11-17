import { Container } from "@mui/material"
import AppBar from "./components/AppBar"
import Post from "./components/Post"
import Todo from "./components/Todo"
import Photo from "./components/Photo"
import React from "react"

function App() {
  const [tab, setTab] = React.useState('post');

  function switchTab(nameTab: string) {
    setTab(nameTab)
  }

  return (
    <>
      <AppBar tab={tab} switchTab={switchTab} />

      <main>
        <Container maxWidth="lg" sx={{ marginTop: 2 }}>

          {/* <SimpleTable /> */}
          {tab === 'post' && <Post />}
          {tab === 'todo' && <Todo />}
          {tab === 'photo' && <Photo />}

        </Container>

      </main>
    </>
  )
}

export default App
