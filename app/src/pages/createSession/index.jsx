// import React, { useState } from 'react';
// import { Backdrop, Box, CircularProgress } from '@material-ui/core';
// import { makeStyles } from '@material-ui/core';
// import { TYPE } from '../../config';
// import CreateSessionForm from './createSessionForm';
// import { createSession, joinSession } from '../../api.service';
// import { generateHash } from '../../utils';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const useStyles = makeStyles((theme) => ({
//   formContainer: {
//     display: 'flex',
//     justifyContent: 'center',
//     backgroundColor: '#E8F1FE',
//     [theme.breakpoints.down(600)]: {
//       backgroundColor: 'white',
//     },
//   },
// }));

// function CreateSession(props) {
//   const { setHideNavbar } = props;
//   const classes = useStyles();
//   const [sessionUrl] = useState(null);
//   const [isApiCallInProcess, setIsApiCallInProcess] = useState(false);

//   const handleCreateSession = async (sessionFormData) => {
//     setIsApiCallInProcess(true);
//     const SessionObj = {
//       name: sessionFormData?.name,
//       meetingId: sessionFormData.name?.trim(),
//     };

//     console.log(sessionFormData);
//     createSession(SessionObj)
//       .then(async (res) => {
//         console.log(res," ==== Creation");
//         if (res.status !== 200) {
//           setIsApiCallInProcess(false);
//           const errorMessage = await res.text();
//           toast.error(errorMessage);
//         } else {
//           const userJoinObj = {
//             roomId:"",
//             userName: sessionFormData.name,
//             userId: generateHash(sessionFormData.name).toString(),
//             roll: "student",
//             photo:""
//           };

//           joinSession(userJoinObj)
//             .then(async (res) => {
//               const data = await res.json();
//               console.log(data);
//               if (data.success) {
//                 setIsApiCallInProcess(false);
//                 setHideNavbar(true);
//                 window.open(data.data, '_blank');
//                 // setSessionUrl(data.data)
//               }
//             })
//             .catch((err) => {
//               setIsApiCallInProcess(false);
//               toast.error(err.message);
//             });
//         }
//       })
//       .catch((err) => {
//         setIsApiCallInProcess(false);
//         toast.error('Server not found');
//       });
//   };
//   return (
//     <Box className={classes.formContainer}>
//       <Backdrop open={isApiCallInProcess} style={{ zIndex: 1 }}>
//         <CircularProgress color="inherit" />
//       </Backdrop>
//       <ToastContainer
//         position="top-right"
//         autoClose={4000}
//         closeOnClick
//         pauseOnHover
//       />
//       {sessionUrl ? (
//         <iframe
//           title="Meeting"
//           className="iframe"
//           src={sessionUrl}
//           allow="camera; microphone; fullscreen; speaker; display-capture"
//           allowFullscreen="true"
//           scrolling="no"
//           overflow="hidden"
//           marginwidth="0"
//           marginheight="0"
//           frameborder="0"
//           position="absolute"
//           height="100%"
//           width="100%"
//           inset="0px"
//         ></iframe>
//       ) : (
//         <>
//           <CreateSessionForm handleCreateSession={handleCreateSession} />
//         </>
//       )}
//     </Box>
//   );
// }

// export default CreateSession;

import React, { useState } from "react";
import { Backdrop, Box, CircularProgress } from "@material-ui/core";
import { makeStyles } from "@material-ui/core";
import CreateSessionForm from "./createSessionForm";
import { createSession, joinSession } from "../../api.service";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const useStyles = makeStyles((theme) => ({
  formContainer: {
    display: "flex",
    justifyContent: "center",
    padding: 18,
    backgroundColor: "#E8F1FE",
    minHeight: "calc(100vh - 80px)",
    [theme.breakpoints.down(600)]: {
      backgroundColor: "#E8F1FE",
      padding: 10,
    },
  },
  iframe: {
    width: "100%",
    height: "100vh",
    border: "none",
  },
}));

// Works with both fetch and axios responses
const normalizeResponse = async (res) => {
  // fetch Response
  if (res && typeof res.json === "function") {
    const status =
      typeof res.status === "number" ? res.status : res.ok ? 200 : 0;
    const data = await res.json();
    return { status, data };
  }

  // axios response
  if (res && typeof res === "object" && Object.prototype.hasOwnProperty.call(res, "data")) {
    const status = typeof res.status === "number" ? res.status : 200;
    return { status, data: res.data };
  }

  // fallback: assume already data
  return { status: 200, data: res };
};

const getErrMessage = (err, fallback) => {
  if (!err) return fallback;
  if (typeof err === "string") return err;
  if (err && err.message) return String(err.message);
  return fallback;
};

const extractRoomId = (createRes) => {
  // your sample path: data.data.data.id
  if (!createRes) return "";
  if (
    createRes.data &&
    createRes.data.data &&
    createRes.data.data.id
  ) {
    return String(createRes.data.data.id);
  }
  return "";
};

const extractJoinUrl = (joinRes) => {
  // your sample path: data.data.url
  if (!joinRes) return "";
  if (joinRes.data && joinRes.data.url) return String(joinRes.data.url);
  return "";
};

function CreateSession(props) {
  const setHideNavbar = props ? props.setHideNavbar : null;
  const classes = useStyles();

  const [isApiCallInProcess, setIsApiCallInProcess] = useState(false);

  const [createRes, setCreateRes] = useState(null);
  const [joinRes, setJoinRes] = useState(null);
  const [joinUrl, setJoinUrl] = useState("");

  const handleCreateSession = async (creationPayload) => {
    setIsApiCallInProcess(true);
    try {
      const res = await createSession(creationPayload);
      const normalized = await normalizeResponse(res);

      if (normalized.status !== 200) {
        toast.error("Create failed");
        setIsApiCallInProcess(false);
        return;
      }

      setCreateRes(normalized.data);

      const roomId = extractRoomId(normalized.data);
      if (!roomId) {
        toast.error("Room created but roomId not found in response");
        setIsApiCallInProcess(false);
        return;
      }

      toast.success("Room created");
      setIsApiCallInProcess(false);
    } catch (err) {
      setIsApiCallInProcess(false);
      toast.error(getErrMessage(err, "Server not found"));
    }
  };

  const handleJoinSession = async (joiningPayload) => {
    setIsApiCallInProcess(true);
    try {
      const res = await joinSession(joiningPayload);
      const normalized = await normalizeResponse(res);

      if (normalized.status !== 200) {
        toast.error("Join failed");
        setIsApiCallInProcess(false);
        return;
      }

      setJoinRes(normalized.data);

      const url = extractJoinUrl(normalized.data);
      if (!url) {
        toast.error("Join successful but embed url not found");
        setIsApiCallInProcess(false);
        return;
      }

      setJoinUrl(url);
      if (typeof setHideNavbar === "function") setHideNavbar(true);
      toast.success("Joined!");

      window.open(url, "_blank");

      setIsApiCallInProcess(false);
    } catch (err) {
      setIsApiCallInProcess(false);
      toast.error(getErrMessage(err, "Join error"));
    }
  };

  return (
    <Box className={classes.formContainer}>
      <Backdrop open={isApiCallInProcess} style={{ zIndex: 1 }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <ToastContainer
        position="top-right"
        autoClose={4000}
        closeOnClick
        pauseOnHover
      />
      <CreateSessionForm
        handleCreateSession={handleCreateSession}
        handleJoinSession={handleJoinSession}
        joinUrl={joinUrl}
        createRes={createRes}
        joinRes={joinRes}
      />
    </Box>
  );
}

export default CreateSession;
