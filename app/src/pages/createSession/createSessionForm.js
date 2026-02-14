// import {
//   makeStyles,
//   Typography,
//   FormLabel,
//   TextField,
//   Button,
//   Box,
//   InputAdornment,
//   IconButton,
//   OutlinedInput,
// } from '@material-ui/core';
// import React, { useEffect, useState } from 'react';
// import computerImg from '../../assets/computerImg.svg';
// import { FileCopy } from '@material-ui/icons';

// const useStyles = makeStyles((theme) => ({
//   form: {
//     backgroundColor: 'white',
//     maxHeight: '650px',
//     width: '440px',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     padding: '18px',
//     boxShadow: '0px 0px 20px 0px rgba(26, 57, 108, 0.05)',
//     borderRadius: '10px',
//     [theme.breakpoints.down(600)]: {
//       height: '100%',
//     },
//   },
//   InputField: {
//     width: '100%',
//     display: 'flex',
//     flexDirection: 'column',
//     paddingBottom: '21px',
//   },
//   computerImg: {
//     height: '109px',
//     width: '157px',
//   },
//   imgBox: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     flexDirection: 'column',
//     marginBottom: '40px',
//   },
//   label: {
//     marginBottom: '8px',
//     color: '#1F3965',
//   },
//   startBtn: {
//     backgroundColor: 'rgba(29, 161, 242, 1)',
//     color: 'white',
//     '&:hover': {
//       backgroundColor: 'rgba(29, 161, 242, 1)',
//       boxShadow: 'none',
//     },
//     '&:disabled': {
//       backgroundColor: 'rgba(29, 161, 242, 1)',
//     },
//     padding: '13px',
//     boxShadow: 'none',
//   },
//   copytxt: {
//     color: '#6B82AB',
//     fontSize: '14px',
//   },
//   btnBox: {
//     width: '100%',
//     marginTop: '20px',
//     display: 'flex',
//   },
// }));

// const CreateSessionForm = (props) => {
//   const { handleCreateSession } = props;
//   const classes = useStyles();
//   const [userName, setUserName] = useState('');
//   const [meetingName, setMeetingName] = useState('');
//   const [link, setLink] = useState(null);
//   const [streamLink, setStreamLink] = useState(null);
//   const [cohostLink, setCohostLink] = useState(null);
//   const [isCopied, setIsCopied] = useState(false);
//   const [isSlinkCopied, setIsSlinkCopied] = useState(false);
//   const [isClinkCopied, setIsClinkCopied] = useState(false);

//   useEffect(() => {
//     if (isCopied) {
//       setTimeout(() => {
//         setIsCopied(false);
//       }, 3000);
//     }
//     if (isSlinkCopied) {
//       setTimeout(() => {
//         setIsSlinkCopied(false);
//       }, 3000);
//     }
//     if (isClinkCopied) {
//       setTimeout(() => {
//         setIsClinkCopied(false);
//       }, 3000);
//     }
//   }, [isCopied, isSlinkCopied, isClinkCopied]);
//   useEffect(() => {
//     if (meetingName === '') {
//       setLink('');
//       setStreamLink('');
//       setCohostLink('');
//     } else {
//       setLink(
//         `${window.location.origin}/n/${meetingName.trim().replaceAll(' ', '-')}`
//       );
//       setStreamLink(
//         `${window.location.origin}/stream/${meetingName
//           .trim()
//           .replaceAll(' ', '-')}`
//       );
//       setCohostLink(
//         `${window.location.origin}/c/${meetingName.trim().replaceAll(' ', '-')}`
//       );
//     }
//   }, [meetingName]);

//   const handleStartClassClick = () => {
//     if (userName !== '' && meetingName !== '') {
//       handleCreateSession({ name: userName, meetingName: meetingName });
//     }
//   };
//   const handleCopyLink = () => {
//     if (meetingName !== '') {
//       window.navigator.clipboard.writeText(link);
//       setIsCopied(true);
//     }
//   };
//   const handleCopyStreamLink = () => {
//     if (meetingName !== '') {
//       window.navigator.clipboard.writeText(streamLink);
//       setIsSlinkCopied(true);
//     }
//   };
//   const handleCopyCohostLink = () => {
//     if (meetingName !== '') {
//       window.navigator.clipboard.writeText(cohostLink);
//       setIsClinkCopied(true);
//     }
//   };
//   return (
//     <Box
//       className={classes.form}
//       style={window.innerHeight < 768 ? { maxHeight: '550px' } : {}}
//     >
//       <Box
//         className={classes.imgBox}
//         style={window.innerHeight < 768 ? { marginBottom: '20px' } : {}}
//       >
//         <img className={classes.computerImg} src={computerImg} alt="Computer" />
//         <Typography variant="p" color="#1DA1F1" component="p">
//           Start your live class in just two clicks
//         </Typography>
//       </Box>
//       <Box
//         className={classes.InputField}
//         style={window.innerHeight < 768 ? { paddingBottom: '8px' } : {}}
//       >
//         <FormLabel className={classes.label}>Your Name</FormLabel>
//         <TextField
//           type="text"
//           onChange={(e) => {
//             setUserName(e.target.value);
//           }}
//           value={userName}
//           id="outlined-basic"
//           placeholder="Eg. Rohit"
//           variant="outlined"
//           color="primary"
//           size="small"
//         />
//       </Box>
//       <Box
//         className={classes.InputField}
//         style={window.innerHeight < 768 ? { paddingBottom: '8px' } : {}}
//       >
//         <FormLabel className={classes.label}>
//           Give a name to your classroom
//         </FormLabel>
//         <TextField
//           type="text"
//           onChange={(e) => {
//             setMeetingName(e.target.value);
//           }}
//           value={meetingName}
//           placeholder="Eg. English"
//           variant="outlined"
//           nowrap="false"
//           size="small"
//           color="primary"
//           className={classes.TextField}
//         />
//       </Box>
//       <Box
//         className={classes.InputField}
//         style={window.innerHeight < 768 ? { paddingBottom: '8px' } : {}}
//       >
//         <FormLabel className={classes.label}>Classroom Links</FormLabel>
//         <OutlinedInput
//           value={link}
//           type="text"
//           size="small"
//           style={{ height: '40px', padding: 0 }}
//           endAdornment={
//             <InputAdornment position="end" className={classes.endAdornment}>
//               <IconButton onClick={handleCopyLink}>
//                 <FileCopy style={isCopied ? { color: 'green' } : {}} />
//               </IconButton>
//             </InputAdornment>
//           }
//           placeholder="Fill in the details to get student link"
//         />
//         <Typography variant="p" className={classes.copytxt}>
//           Students can join the classroom using above link
//         </Typography>
//         <OutlinedInput
//           value={streamLink}
//           type="text"
//           size="small"
//           style={{ height: '40px', padding: 0, marginTop: '10px' }}
//           endAdornment={
//             <InputAdornment position="end" className={classes.endAdornment}>
//               <IconButton onClick={handleCopyStreamLink}>
//                 <FileCopy style={isSlinkCopied ? { color: 'green' } : {}} />
//               </IconButton>
//             </InputAdornment>
//           }
//           placeholder="Fill in the details to get stream link"
//         />
//         <Typography variant="p" className={classes.copytxt}>
//           Students can join one way streaming class
//         </Typography>
//         <OutlinedInput
//           value={cohostLink}
//           type="text"
//           size="small"
//           style={{ height: '40px', padding: 0, marginTop: '10px' }}
//           endAdornment={
//             <InputAdornment position="end" className={classes.endAdornment}>
//               <IconButton onClick={handleCopyCohostLink}>
//                 <FileCopy style={isClinkCopied ? { color: 'green' } : {}} />
//               </IconButton>
//             </InputAdornment>
//           }
//           placeholder="Fill in the details to get co-teacher link"
//         />
//         <Typography variant="p" className={classes.copytxt}>
//           Co-Teachers can join using the above link
//         </Typography>
//       </Box>

//       <Box className={classes.btnBox}>
//         <Button
//           fullWidth
//           variant="contained"
//           type="button"
//           onClick={handleStartClassClick}
//           className={classes.startBtn}
//         >
//           Start Meeting
//         </Button>
//       </Box>
//     </Box>
//   );
// };

// export default CreateSessionForm;

// import React, { useMemo, useState } from "react";
// import {
//   makeStyles,
//   Typography,
//   FormLabel,
//   TextField,
//   Button,
//   Box,
//   Divider,
//   Switch,
//   FormControlLabel,
//   InputAdornment,
//   Snackbar,
//   Paper,
//   Tabs,
//   Tab,
//   Chip,
// } from "@material-ui/core";
// import { FileCopy, OpenInNew } from "@material-ui/icons";

// const useStyles = makeStyles((theme) => ({
//   root: {
//     backgroundColor: "white",
//     width: "100%",
//     maxWidth: 980,
//     borderRadius: 14,
//     boxShadow: "0px 0px 22px rgba(26, 57, 108, 0.08)",
//     overflow: "hidden",
//   },
//   topBar: {
//     padding: 18,
//     background: "#F7FAFF",
//     borderBottom: "1px solid rgba(31,57,101,0.10)",
//   },
//   title: { color: "#1F3965", fontWeight: 800 },
//   subtitle: { color: "#6B82AB", fontSize: 14, marginTop: 4 },

//   body: { padding: 18 },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: 14,
//     [theme.breakpoints.down(900)]: { gridTemplateColumns: "1fr" },
//   },

//   card: {
//     border: "1px solid rgba(31,57,101,0.10)",
//     borderRadius: 12,
//     padding: 14,
//     background: "white",
//   },
//   sectionTitle: {
//     color: "#1F3965",
//     fontWeight: 800,
//     marginBottom: 10,
//     display: "flex",
//     alignItems: "center",
//     gap: 10,
//   },
//   badge: {
//     height: 22,
//     fontSize: 12,
//     background: "rgba(29,161,242,0.12)",
//     color: "#1DA1F2",
//   },

//   field: {
//     width: "100%",
//     display: "flex",
//     flexDirection: "column",
//     gap: 8,
//     marginBottom: 12,
//   },
//   label: { color: "#1F3965", fontWeight: 700, fontSize: 13 },

//   switches: { display: "flex", gap: 16, flexWrap: "wrap" },

//   actions: {
//     display: "flex",
//     gap: 12,
//     marginTop: 10,
//     [theme.breakpoints.down(600)]: { flexDirection: "column" },
//   },
//   primaryBtn: {
//     backgroundColor: "rgba(29, 161, 242, 1)",
//     color: "white",
//     "&:hover": { backgroundColor: "rgba(29, 161, 242, 1)", boxShadow: "none" },
//     "&:disabled": { backgroundColor: "rgba(29, 161, 242, 0.55)", color: "white" },
//     padding: "12px 14px",
//     boxShadow: "none",
//   },
//   secondaryBtn: {
//     borderColor: "rgba(29, 161, 242, 0.35)",
//     color: "#1F3965",
//     padding: "12px 14px",
//   },

//   codeBox: {
//     background: "#F7FAFF",
//     border: "1px solid rgba(31,57,101,0.10)",
//     borderRadius: 12,
//     padding: 12,
//   },
//   codeField: {
//     fontFamily:
//       "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
//     fontSize: 12,
//   },
//   tinyNote: { color: "#6B82AB", fontSize: 13, marginTop: 8 },

//   urlRow: {
//     display: "flex",
//     gap: 10,
//     alignItems: "center",
//     [theme.breakpoints.down(600)]: { flexDirection: "column", alignItems: "stretch" },
//   },
// }));

// function TabPanel(props) {
//   const { value, index, children } = props;
//   if (value !== index) return null;
//   return <Box style={{ marginTop: 12 }}>{children}</Box>;
// }

// const CreateSessionForm = (props) => {
//   const classes = useStyles();

//   const handleCreateSession = props && props.handleCreateSession ? props.handleCreateSession : null;
//   const handleJoinSession = props && props.handleJoinSession ? props.handleJoinSession : null;

//   const [tab, setTab] = useState(0);
//   const [toastOpen, setToastOpen] = useState(false);

//   const [createForm, setCreateForm] = useState({
//     name: "Weekly Team Meeting 3",
//     hostId: "12345",
//     hostName: "John Doe",
//     scheduledAt: "2026-02-20T10:00",
//     maxParticipants: 100,
//     chat: false,
//     recording: false,
//   });

//   const [joinForm, setJoinForm] = useState({
//     roomId: "",
//     userId: "12345",
//     userName: "John Doe",
//     role: "student", // host | co-teacher | student
//     photo: "",
//   });

//   // server expects ISO string
//   const creationPayload = useMemo(() => {
//     return {
//       name: (createForm.name || "").trim(),
//       hostId: (createForm.hostId || "").trim(),
//       hostName: (createForm.hostName || "").trim(),
//       scheduledAt: createForm.scheduledAt ? new Date(createForm.scheduledAt).toISOString() : "",
//       maxParticipants: Number(createForm.maxParticipants) || 100,
//       chat: !!createForm.chat,
//       recording: !!createForm.recording,
//     };
//   }, [createForm]);

//   const joiningPayload = useMemo(() => {
//     return {
//       roomId: (joinForm.roomId || "").trim(),
//       userId: (joinForm.userId || "").trim(),
//       userName: (joinForm.userName || "").trim(),
//       role: (joinForm.role || "student").trim(),
//       photo: joinForm.photo || "",
//     };
//   }, [joinForm]);

//   const createValid =
//     creationPayload.name &&
//     creationPayload.hostId &&
//     creationPayload.hostName &&
//     creationPayload.scheduledAt &&
//     creationPayload.maxParticipants > 0;

//   const joinValid =
//     joiningPayload.roomId &&
//     joiningPayload.userId &&
//     joiningPayload.userName &&
//     joiningPayload.role;

//   const updateCreate = (key) => (e) => {
//     const target = e && e.target ? e.target : null;
//     const isCheckbox = target && target.type === "checkbox";
//     const val = isCheckbox ? target.checked : target ? target.value : "";
//     setCreateForm((p) => ({ ...p, [key]: val }));
//   };

//   const updateJoin = (key) => (e) => {
//     const target = e && e.target ? e.target : null;
//     const val = target ? target.value : "";
//     setJoinForm((p) => ({ ...p, [key]: val }));
//   };

//   const copyJSON = (obj) => {
//     try {
//       navigator.clipboard.writeText(JSON.stringify(obj, null, 2));
//       setToastOpen(true);
//     } catch (e) {}
//   };

//   const openUrl = (url) => {
//     if (!url) return;
//     window.open(url, "_blank");
//   };

//   const onCreateClick = () => {
//     if (!createValid) return;
//     if (handleCreateSession) handleCreateSession(creationPayload);
//   };

//   const onJoinClick = () => {
//     if (!joinValid) return;
//     if (handleJoinSession) handleJoinSession(joiningPayload);
//   };

//   return (
//     <Paper className={classes.root}>
//       <Box className={classes.topBar}>
//         <Typography variant="h5" className={classes.title}>
//           Meeting Console
//         </Typography>
//         <Typography className={classes.subtitle}>
//           Create a room, then join with role — host / co-teacher / student. Responsive & production-ready UI.
//         </Typography>
//       </Box>

//       <Tabs
//         value={tab}
//         onChange={(e, v) => setTab(v)}
//         indicatorColor="primary"
//         textColor="primary"
//         variant="fullWidth"
//       >
//         <Tab label="Create Room" />
//         <Tab label="Join Room" />
//       </Tabs>

//       <Box className={classes.body}>
//         {/* CREATE TAB */}
//         <TabPanel value={tab} index={0}>
//           <Box className={classes.grid}>
//             {/* Create Form */}
//             <Box className={classes.card}>
//               <Box className={classes.sectionTitle}>
//                 Room Creation
//                 <Chip className={classes.badge} size="small" label="payload" />
//               </Box>

//               <Box className={classes.field}>
//                 <FormLabel className={classes.label}>Meeting Name</FormLabel>
//                 <TextField
//                   variant="outlined"
//                   size="small"
//                   value={createForm.name}
//                   onChange={updateCreate("name")}
//                   placeholder="Eg. Weekly Team Meeting"
//                 />
//               </Box>

//               <Box className={classes.grid}>
//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>Host ID</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     value={createForm.hostId}
//                     onChange={updateCreate("hostId")}
//                     placeholder="Eg. 12345"
//                   />
//                 </Box>

//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>Host Name</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     value={createForm.hostName}
//                     onChange={updateCreate("hostName")}
//                     placeholder="Eg. John Doe"
//                   />
//                 </Box>
//               </Box>

//               <Box className={classes.grid}>
//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>Scheduled At</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     type="datetime-local"
//                     value={createForm.scheduledAt}
//                     onChange={updateCreate("scheduledAt")}
//                     InputLabelProps={{ shrink: true }}
//                   />
//                   <Typography className={classes.tinyNote}>
//                     UI input → server এ ISO time (Z) হিসেবে যাবে।
//                   </Typography>
//                 </Box>

//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>Max Participants</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     type="number"
//                     value={createForm.maxParticipants}
//                     onChange={updateCreate("maxParticipants")}
//                     inputProps={{ min: 1, max: 100000 }}
//                     InputProps={{
//                       endAdornment: (
//                         <InputAdornment position="end">people</InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Box>
//               </Box>

//               <Box className={classes.field}>
//                 <FormLabel className={classes.label}>Features</FormLabel>
//                 <Box className={classes.switches}>
//                   <FormControlLabel
//                     control={
//                       <Switch
//                         checked={!!createForm.chat}
//                         onChange={updateCreate("chat")}
//                         color="primary"
//                       />
//                     }
//                     label="Chat"
//                   />
//                   <FormControlLabel
//                     control={
//                       <Switch
//                         checked={!!createForm.recording}
//                         onChange={updateCreate("recording")}
//                         color="primary"
//                       />
//                     }
//                     label="Recording"
//                   />
//                 </Box>
//               </Box>

//               <Divider style={{ margin: "8px 0 12px" }} />

//               <Box className={classes.actions}>
//                 <Button
//                   variant="outlined"
//                   fullWidth
//                   className={classes.secondaryBtn}
//                   onClick={() => copyJSON(creationPayload)}
//                   startIcon={<FileCopy />}
//                 >
//                   Copy Payload
//                 </Button>

//                 <Button
//                   variant="contained"
//                   fullWidth
//                   className={classes.primaryBtn}
//                   onClick={onCreateClick}
//                   disabled={!createValid}
//                 >
//                   Create Room
//                 </Button>
//               </Box>
//             </Box>

//             {/* Create Payload Preview */}
//             <Box className={classes.card}>
//               <Box className={classes.sectionTitle}>
//                 Preview
//                 <Chip className={classes.badge} size="small" label="json" />
//               </Box>

//               <Box className={classes.codeBox}>
//                 <TextField
//                   variant="outlined"
//                   size="small"
//                   fullWidth
//                   multiline
//                   rows={18}
//                   value={JSON.stringify(creationPayload, null, 2)}
//                   InputProps={{ readOnly: true, classes: { input: classes.codeField } }}
//                 />
//               </Box>

//               <Typography className={classes.tinyNote}>
//                 Create response আসলে, roomId (id) কপি করে Join tab এ গিয়ে join করো।
//               </Typography>
//             </Box>
//           </Box>
//         </TabPanel>

//         {/* JOIN TAB */}
//         <TabPanel value={tab} index={1}>
//           <Box className={classes.grid}>
//             {/* Join Form */}
//             <Box className={classes.card}>
//               <Box className={classes.sectionTitle}>
//                 Join Room
//                 <Chip className={classes.badge} size="small" label="role based" />
//               </Box>

//               <Box className={classes.field}>
//                 <FormLabel className={classes.label}>Room ID</FormLabel>
//                 <TextField
//                   variant="outlined"
//                   size="small"
//                   value={joinForm.roomId}
//                   onChange={updateJoin("roomId")}
//                   placeholder='Eg. room_1771059772881_cfbe22799b657ab0'
//                 />
//                 <Typography className={classes.tinyNote}>
//                   Create response এর ভিতরে: data.data.data.id
//                 </Typography>
//               </Box>

//               <Box className={classes.grid}>
//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>User ID</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     value={joinForm.userId}
//                     onChange={updateJoin("userId")}
//                     placeholder="Eg. 12345"
//                   />
//                 </Box>

//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>User Name</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     value={joinForm.userName}
//                     onChange={updateJoin("userName")}
//                     placeholder="Eg. John Doe"
//                   />
//                 </Box>
//               </Box>

//               <Box className={classes.grid}>
//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>Role</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     select
//                     SelectProps={{ native: true }}
//                     value={joinForm.role}
//                     onChange={updateJoin("role")}
//                   >
//                     <option value="host">host</option>
//                     <option value="co-teacher">co-teacher</option>
//                     <option value="student">student</option>
//                   </TextField>
//                 </Box>

//                 <Box className={classes.field}>
//                   <FormLabel className={classes.label}>Photo (optional)</FormLabel>
//                   <TextField
//                     variant="outlined"
//                     size="small"
//                     value={joinForm.photo}
//                     onChange={updateJoin("photo")}
//                     placeholder="photo url / base64 / empty"
//                   />
//                 </Box>
//               </Box>

//               <Divider style={{ margin: "8px 0 12px" }} />

//               <Box className={classes.actions}>
//                 <Button
//                   variant="outlined"
//                   fullWidth
//                   className={classes.secondaryBtn}
//                   onClick={() => copyJSON(joiningPayload)}
//                   startIcon={<FileCopy />}
//                 >
//                   Copy Payload
//                 </Button>

//                 <Button
//                   variant="contained"
//                   fullWidth
//                   className={classes.primaryBtn}
//                   onClick={onJoinClick}
//                   disabled={!joinValid}
//                 >
//                   Join Room
//                 </Button>
//               </Box>
//             </Box>

//             {/* Join Payload Preview */}
//             <Box className={classes.card}>
//               <Box className={classes.sectionTitle}>
//                 Preview
//                 <Chip className={classes.badge} size="small" label="json" />
//               </Box>

//               <Box className={classes.codeBox}>
//                 <TextField
//                   variant="outlined"
//                   size="small"
//                   fullWidth
//                   multiline
//                   rows={18}
//                   value={JSON.stringify(joiningPayload, null, 2)}
//                   InputProps={{ readOnly: true, classes: { input: classes.codeField } }}
//                 />
//               </Box>

//               <Typography className={classes.tinyNote}>
//                 Join response এ embed url আসবে — সেটাই iframe/open দিয়ে খুলবে।
//               </Typography>

//               <Box style={{ marginTop: 12 }}>
//                 <Button
//                   fullWidth
//                   variant="outlined"
//                   className={classes.secondaryBtn}
//                   onClick={() => openUrl(props && props.joinUrl ? props.joinUrl : "")}
//                   startIcon={<OpenInNew />}
//                   disabled={!(props && props.joinUrl)}
//                 >
//                   Open Last Join URL
//                 </Button>
//               </Box>
//             </Box>
//           </Box>
//         </TabPanel>

//         <Snackbar
//           open={toastOpen}
//           autoHideDuration={2000}
//           onClose={() => setToastOpen(false)}
//           message="Copied!"
//         />
//       </Box>
//     </Paper>
//   );
// };

// export default CreateSessionForm;


import React, { useEffect, useMemo, useState } from "react";
import {
  makeStyles,
  Typography,
  FormLabel,
  TextField,
  Button,
  Box,
  Divider,
  Switch,
  FormControlLabel,
  InputAdornment,
  Snackbar,
  Paper,
  Tabs,
  Tab,
  Chip,
} from "@material-ui/core";
import { FileCopy, OpenInNew } from "@material-ui/icons";

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: "white",
    width: "100%",
    maxWidth: 980,
    borderRadius: 16,
    boxShadow: "0px 10px 30px rgba(26, 57, 108, 0.10)",
    overflow: "hidden",
  },

  topBar: {
    padding: 18,
    background:
      "linear-gradient(135deg, rgba(29,161,242,0.14) 0%, rgba(31,57,101,0.06) 60%, rgba(29,161,242,0.10) 100%)",
    borderBottom: "1px solid rgba(31,57,101,0.10)",
  },
  title: { color: "#1F3965", fontWeight: 900, letterSpacing: 0.2 },
  subtitle: { color: "#5f759c", fontSize: 14, marginTop: 6 },

  body: {
    padding: 16,
    [theme.breakpoints.down(600)]: { padding: 12 },
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 14,
    [theme.breakpoints.down(900)]: { gridTemplateColumns: "1fr" },
  },

  card: {
    border: "1px solid rgba(31,57,101,0.10)",
    borderRadius: 14,
    padding: 14,
    background: "white",
  },

  sectionTitle: {
    color: "#1F3965",
    fontWeight: 900,
    marginBottom: 10,
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  badge: {
    height: 22,
    fontSize: 12,
    background: "rgba(29,161,242,0.12)",
    color: "#1DA1F2",
  },

  field: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginBottom: 12,
  },
  label: { color: "#1F3965", fontWeight: 800, fontSize: 13 },

  switches: { display: "flex", gap: 16, flexWrap: "wrap" },

  actions: {
    display: "flex",
    gap: 12,
    marginTop: 10,
    [theme.breakpoints.down(600)]: { flexDirection: "column" },
  },
  primaryBtn: {
    backgroundColor: "rgba(29, 161, 242, 1)",
    color: "white",
    "&:hover": { backgroundColor: "rgba(29, 161, 242, 1)", boxShadow: "none" },
    "&:disabled": {
      backgroundColor: "rgba(29, 161, 242, 0.55)",
      color: "white",
    },
    padding: "12px 14px",
    boxShadow: "none",
    borderRadius: 12,
    fontWeight: 800,
  },
  secondaryBtn: {
    borderColor: "rgba(29, 161, 242, 0.35)",
    color: "#1F3965",
    padding: "12px 14px",
    borderRadius: 12,
    fontWeight: 800,
  },

  codeBox: {
    background: "#F7FAFF",
    border: "1px solid rgba(31,57,101,0.10)",
    borderRadius: 14,
    padding: 12,
  },
  codeField: {
    fontFamily:
      "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: 12,
  },
  tinyNote: { color: "#6B82AB", fontSize: 13, marginTop: 8 },

  // Tabs pill/segmented design
  tabsWrap: {
    padding: "12px 16px 0 16px",
    [theme.breakpoints.down(600)]: { padding: "10px 12px 0 12px" },
  },
  tabsRoot: {
    background: "#F4F8FF",
    border: "1px solid rgba(31,57,101,0.10)",
    borderRadius: 999,
    padding: 4,
    minHeight: 44,
  },
  indicator: {
    height: "100%",
    borderRadius: 999,
    background: "rgba(29,161,242,1)",
  },
  tabRoot: {
    minHeight: 44,
    textTransform: "none",
    fontWeight: 900,
    color: "#1F3965",
    zIndex: 1,
  },
  tabSelected: {
    color: "white !important",
  },
}));

function TabPanel(props) {
  const value = props.value;
  const index = props.index;
  const children = props.children;
  if (value !== index) return null;
  return <Box style={{ marginTop: 12 }}>{children}</Box>;
}

function safeTrim(v) {
  return v ? String(v).trim() : "";
}

function extractRoomIdFromCreateRes(createRes) {
  // supports multiple nesting variants
  if (!createRes) return "";
  if (createRes.data && createRes.data.data && createRes.data.data.id) {
    return String(createRes.data.data.id);
  }
  if (
    createRes.data &&
    createRes.data.data &&
    createRes.data.data.data &&
    createRes.data.data.data.id
  ) {
    return String(createRes.data.data.data.id);
  }
  if (
    createRes.data &&
    createRes.data.data &&
    createRes.data.data.roomId
  ) {
    return String(createRes.data.data.roomId);
  }
  return "";
}

function CreateSessionForm(props) {
  const classes = useStyles();

  const handleCreateSession =
    props && props.handleCreateSession ? props.handleCreateSession : null;
  const handleJoinSession =
    props && props.handleJoinSession ? props.handleJoinSession : null;

  const createRes = props && props.createRes ? props.createRes : null;
  const joinUrl = props && props.joinUrl ? props.joinUrl : "";

  const [tab, setTab] = useState(0);
  const [toastOpen, setToastOpen] = useState(false);

  const [createForm, setCreateForm] = useState({
    name: "Weekly Team Meeting 3",
    hostId: "12345",
    hostName: "John Doe",
    scheduledAt: "2026-02-20T10:00",
    maxParticipants: 100,
    chat: false,
    recording: false,
  });

  const [joinForm, setJoinForm] = useState({
    roomId: "",
    userId: "12345",
    userName: "John Doe",
    role: "student",
    photo: "",
  });

  // Auto-fill roomId after create response
  useEffect(() => {
    const autoRoomId = extractRoomIdFromCreateRes(createRes);
    if (!autoRoomId) return;

    setJoinForm(function (prev) {
      // only set if empty (do not overwrite user edits)
      const prevRoomId = prev && prev.roomId ? String(prev.roomId).trim() : "";
      if (!prevRoomId) {
        return { ...prev, roomId: autoRoomId };
      }
      return prev;
    });

    // jump to join tab
    setTab(1);
  }, [createRes]);

  const creationPayload = useMemo(() => {
    return {
      name: safeTrim(createForm.name),
      hostId: safeTrim(createForm.hostId),
      hostName: safeTrim(createForm.hostName),
      scheduledAt: createForm.scheduledAt
        ? new Date(createForm.scheduledAt).toISOString()
        : "",
      maxParticipants: Number(createForm.maxParticipants) || 100,
      chat: !!createForm.chat,
      recording: !!createForm.recording,
    };
  }, [createForm]);

  const joiningPayload = useMemo(() => {
    return {
      roomId: safeTrim(joinForm.roomId),
      userId: safeTrim(joinForm.userId),
      userName: safeTrim(joinForm.userName),
      role: safeTrim(joinForm.role) || "student",
      photo: joinForm.photo ? String(joinForm.photo) : "",
    };
  }, [joinForm]);

  const createValid =
    creationPayload.name &&
    creationPayload.hostId &&
    creationPayload.hostName &&
    creationPayload.scheduledAt &&
    creationPayload.maxParticipants > 0;

  const joinValid =
    joiningPayload.roomId &&
    joiningPayload.userId &&
    joiningPayload.userName &&
    joiningPayload.role;

  const updateCreate = (key) => (e) => {
    const target = e && e.target ? e.target : null;
    const isCheckbox = target && target.type === "checkbox";
    const val = isCheckbox ? target.checked : target ? target.value : "";
    setCreateForm(function (p) {
      return { ...p, [key]: val };
    });
  };

  const updateJoin = (key) => (e) => {
    const target = e && e.target ? e.target : null;
    const val = target ? target.value : "";
    setJoinForm(function (p) {
      return { ...p, [key]: val };
    });
  };

  const copyJSON = (obj) => {
    try {
      navigator.clipboard.writeText(JSON.stringify(obj, null, 2));
      setToastOpen(true);
    } catch (e) {}
  };

  const openUrl = (url) => {
    if (!url) return;
    window.open(url, "_blank");
  };

  const onCreateClick = () => {
    if (!createValid) return;
    if (handleCreateSession) handleCreateSession(creationPayload);
  };

  const onJoinClick = () => {
    if (!joinValid) return;
    if (handleJoinSession) handleJoinSession(joiningPayload);
  };

  return (
    <Paper className={classes.root}>
      <Box className={classes.topBar}>
        <Typography variant="h5" className={classes.title}>
          Create Your Room
        </Typography>
        <Typography className={classes.subtitle}>
          Create a room, auto-fill the Room ID, then join as Host / Co-teacher / Student.
        </Typography>
      </Box>


      {/* Redesigned Tabs */}
      <Box className={classes.tabsWrap}>
        <Tabs
          value={tab}
          onChange={(e, v) => setTab(v)}
          variant="fullWidth"
          classes={{ root: classes.tabsRoot, indicator: classes.indicator }}
        >
          <Tab
            label="Create Room"
            classes={{ root: classes.tabRoot, selected: classes.tabSelected }}
          />
          <Tab
            label="Join Room"
            classes={{ root: classes.tabRoot, selected: classes.tabSelected }}
          />
        </Tabs>
      </Box>

      <Box className={classes.body}>
        {/* CREATE TAB */}
        <TabPanel value={tab} index={0}>
          <Box className={classes.grid}>
            <Box className={classes.card}>
              <Box className={classes.sectionTitle}>
                Room Creation <Chip className={classes.badge} size="small" label="payload" />
              </Box>

              <Box className={classes.field}>
                <FormLabel className={classes.label}>Meeting Name</FormLabel>
                <TextField
                  variant="outlined"
                  size="small"
                  value={createForm.name}
                  onChange={updateCreate("name")}
                  placeholder="Eg. Weekly Team Meeting"
                />
              </Box>

              <Box className={classes.grid}>
                <Box className={classes.field}>
                  <FormLabel className={classes.label}>Host ID</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    value={createForm.hostId}
                    onChange={updateCreate("hostId")}
                    placeholder="Eg. 12345"
                  />
                </Box>

                <Box className={classes.field}>
                  <FormLabel className={classes.label}>Host Name</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    value={createForm.hostName}
                    onChange={updateCreate("hostName")}
                    placeholder="Eg. John Doe"
                  />
                </Box>
              </Box>

              <Box className={classes.grid}>
                <Box className={classes.field}>
                  <FormLabel className={classes.label}>Scheduled At</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    type="datetime-local"
                    value={createForm.scheduledAt}
                    onChange={updateCreate("scheduledAt")}
                    InputLabelProps={{ shrink: true }}
                  />
                 
                </Box>

                <Box className={classes.field}>
                  <FormLabel className={classes.label}>Max Participants</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    type="number"
                    value={createForm.maxParticipants}
                    onChange={updateCreate("maxParticipants")}
                    inputProps={{ min: 1, max: 100000 }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">people</InputAdornment>
                      ),
                    }}
                  />
                </Box>
              </Box>

              <Box className={classes.field}>
                <FormLabel className={classes.label}>Features</FormLabel>
                <Box className={classes.switches}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={!!createForm.chat}
                        onChange={updateCreate("chat")}
                        color="primary"
                      />
                    }
                    label="Chat"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={!!createForm.recording}
                        onChange={updateCreate("recording")}
                        color="primary"
                      />
                    }
                    label="Recording"
                  />
                </Box>
              </Box>

              <Divider style={{ margin: "8px 0 12px" }} />

              <Box className={classes.actions}>
                <Button
                  variant="outlined"
                  fullWidth
                  className={classes.secondaryBtn}
                  onClick={() => copyJSON(creationPayload)}
                  startIcon={<FileCopy />}
                >
                  Copy Payload
                </Button>

                <Button
                  variant="contained"
                  fullWidth
                  className={classes.primaryBtn}
                  onClick={onCreateClick}
                  disabled={!createValid}
                >
                  Create Room
                </Button>
              </Box>
            </Box>

            <Box className={classes.card}>
              <Box className={classes.sectionTitle}>
                Preview <Chip className={classes.badge} size="small" label="json" />
              </Box>

              <Box className={classes.codeBox}>
                <TextField
                  variant="outlined"
                  size="small"
                  fullWidth
                  multiline
                  rows={18}
                  value={JSON.stringify(creationPayload, null, 2)}
                  InputProps={{
                    readOnly: true,
                    classes: { input: classes.codeField },
                  }}
                />
              </Box>

              <Typography className={classes.tinyNote}>
              After a successful create, the Room ID will auto-fill in the Join tab — you can still edit it anytime.
              </Typography>

            </Box>
          </Box>
        </TabPanel>

        {/* JOIN TAB */}
        <TabPanel value={tab} index={1}>
          <Box className={classes.grid}>
            <Box className={classes.card}>
              <Box className={classes.sectionTitle}>
                Join Room <Chip className={classes.badge} size="small" label="role based" />
              </Box>

              <Box className={classes.field}>
                <FormLabel className={classes.label}>Room ID (auto / editable)</FormLabel>
                <TextField
                  variant="outlined"
                  size="small"
                  value={joinForm.roomId}
                  // InputProps={{ readOnly: true }}
                  onChange={updateJoin("roomId")}
                  placeholder="room_xxx"
                />
              </Box>

              <Box className={classes.grid}>
                <Box className={classes.field}>
                  <FormLabel className={classes.label}>User ID</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    value={joinForm.userId}
                    // InputProps={{ readOnly: true }}
                    onChange={updateJoin("userId")}
                    // style={{ background: "#F6F7FB", borderRadius: 10 }}
                  />
                </Box>

                <Box className={classes.field}>
                  <FormLabel className={classes.label}>User Name</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    // InputProps={{ readOnly: true }}
                    value={joinForm.userName}
                    onChange={updateJoin("userName")}
                    // style={{ background: "#F6F7FB", borderRadius: 10 }}
                  />
                </Box>
              </Box>

              <Box className={classes.grid}>
                <Box className={classes.field}>
                  <FormLabel className={classes.label}>Role</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    select
                    SelectProps={{ native: true }}
                    value={joinForm.role}
                    onChange={updateJoin("role")}
                  >
                    <option value="host">host</option>
                    <option value="co-teacher">co-teacher</option>
                    <option value="student">student</option>
                  </TextField>
                </Box>

                <Box className={classes.field}>
                  <FormLabel className={classes.label}>Photo (optional)</FormLabel>
                  <TextField
                    variant="outlined"
                    size="small"
                    value={joinForm.photo}
                    // InputProps={{ readOnly: true }}
                    onChange={updateJoin("photo")}
                    placeholder="photo url / base64 / empty"
                    // style={{ background: "#F6F7FB", borderRadius: 10 }}
                  />
                </Box>
              </Box>

              <Divider style={{ margin: "8px 0 12px" }} />

              <Box className={classes.actions}>
                <Button
                  variant="outlined"
                  fullWidth
                  className={classes.secondaryBtn}
                  onClick={() => copyJSON(joiningPayload)}
                  startIcon={<FileCopy />}
                >
                  Copy Payload
                </Button>

                <Button
                  variant="contained"
                  fullWidth
                  className={classes.primaryBtn}
                  onClick={onJoinClick}
                  disabled={!joinValid}
                >
                  Join Room
                </Button>
              </Box>
            </Box>

            <Box className={classes.card}>
              <Box className={classes.sectionTitle}>
                Preview <Chip className={classes.badge} size="small" label="json" />
              </Box>

              <Box className={classes.codeBox}>
                <TextField
                  variant="outlined"
                  size="small"
                  fullWidth
                  multiline
                  rows={18}
                  value={JSON.stringify(joiningPayload, null, 2)}
                  InputProps={{
                    readOnly: true,
                    classes: { input: classes.codeField },
                  }}
                />
              </Box>

              <Typography className={classes.tinyNote}>
                After a successful join, you can reopen the meeting anytime using the button below.
              </Typography>
              <Box style={{ marginTop: 12 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  className={classes.secondaryBtn}
                  onClick={() => openUrl(joinUrl)}
                  startIcon={<OpenInNew />}
                  disabled={!joinUrl}
                >
                  Open Last Join URL
                </Button>
              </Box>
            </Box>
          </Box>
        </TabPanel>

        <Snackbar
          open={toastOpen}
          autoHideDuration={2000}
          onClose={() => setToastOpen(false)}
          message="Copied!"
        />
      </Box>
    </Paper>
  );
}

export default CreateSessionForm;
