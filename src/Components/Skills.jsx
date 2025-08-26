import React from 'react'

const Skills = () => {
  return (
    <div id="Skills" className="min-h-screen w-full flex flex-col gap-4 items-center justify-center">
        <h1 className="text-center font-bold text-5xl px-3 py-6">Skills</h1>
        <div className="flex flex-col gap-2 border-2 rounded-lg border-teal-700 px-3 py-3">
                <label><b>Languages : </b><span>HTML/CSS JavaScript, Java, Node.js</span></label><br/>
                <label><b>Libraries : </b><span>React.Js,Express.Js</span></label><br/>
                <label><b>DataBase : </b><span>SQL, MongoDB</span></label><br/>
                <label><b>DevTools : </b><span>VS Code, Github, IntelliJ</span></label>

        </div>
        
    </div>
  )
}

export default Skills