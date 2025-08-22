import { useState } from "react"

function Folder(props) {
    const { node } = props
    const [isFolderOpen, setFolderOpen] = useState(true)

    const handleToggle = () => {
        setFolderOpen((prev) => !prev)
    }

    return (
        <>
            <div style={{ paddingLeft: "10px", borderLeft: "1px solid cyan" }}>
                {
                    node.name
                    && <div onClick={handleToggle}>📂{node.name}</div>
                }
                {isFolderOpen &&
                    node.folder &&
                    node.folder.map((folder, ind) => (
                        <Folder node={folder} key={ind} />

                    ))
                }
                {isFolderOpen &&
                    node.files &&
                    node.files.map((file, ind) => (
                        <div key={ind}>📝{file.name}</div>
                    ))
                }
            </div>
        </>
    )

}

export default Folder