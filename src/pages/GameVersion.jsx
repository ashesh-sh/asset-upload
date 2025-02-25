import React, {useState, useEffect} from "react";
import {useSelector, useDispatch} from "react-redux";
import {getGameVersion} from "../store/game-version/game-version-action.js";
import UpdateVersionModal from "../components/Modals/UpdateVersionModal.jsx";

function GameVersion() {
    const [versionModalOpen, setVersionModalOpen] = useState(false);
    const {gameVersion} = useSelector((state) => state.gameVersion)
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getGameVersion())
    }, [dispatch]);
    
    const toggleVersionModalHandler = () => {
        setVersionModalOpen(!versionModalOpen);
    }
    return (
        <div className="main flex flex-col gap-7 grow w-full overflow-auto dark:text-white">
            <div className="border-2 rounded-md shadow-md p-5">
                <h1 className="text-3xl font-dark dark:text-white">Game Version</h1>
                <table className="table table-auto w-full">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Android Version</th>
                        <th>ios Version</th>
                        <th>Download URL</th>
                        <th>Updated At</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td className="text-center">{gameVersion._id}</td>
                        <td className="text-center">{gameVersion.androidGameVersion}</td>
                        <td className="text-center">{gameVersion.iosGameVersion}</td>
                        <td className="text-center">
                            <a href={gameVersion.downloadURL} target="_blank" rel="noopener" className="underline">{gameVersion.downloadURL}</a>
                        </td>
                        <td className="text-center">{gameVersion.updatedAt}</td>
                        <td ><div className="w-full flex item-center justify-center">
                            <div className="btn btn-primary" onClick={toggleVersionModalHandler}>Update</div>
                        </div></td>
                    </tr>
                    </tbody>
                </table>
            </div>
            <UpdateVersionModal open={versionModalOpen} toggleModal={toggleVersionModalHandler} game={gameVersion}/>
        </div>
    );
}

export default GameVersion;
