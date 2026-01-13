import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Container,
  Paper,
  Typography,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Stepper,
  Step,
  StepLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  Alert,
  CircularProgress,
  Divider,
  FormHelperText,
} from '@mui/material';
import { Upload as UploadIcon, Send as SendIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

// Validation Schema
const admissionSchema = yup.object().shape({
  // Father's Details
  fatherFirstName: yup.string().required('Father\'s first name is required'),
  fatherLastName: yup.string().required('Father\'s last name is required'),
  fatherOccupation: yup.string().required('Father\'s occupation is required'),
  fatherCompany: yup.string().required('Company name is required'),
  fatherMobile: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Must be exactly 10 digits')
    .required('Father\'s mobile is required'),
  fatherEmail: yup.string().email('Invalid email').required('Father\'s email is required'),
  fatherSalary: yup.number().positive().required('Father\'s salary is required'),
  
  // Mother's Details
  motherFirstName: yup.string().required('Mother\'s first name is required'),
  motherLastName: yup.string().required('Mother\'s last name is required'),
  motherOccupation: yup.string().required('Mother\'s occupation is required'),
  motherCompany: yup.string().required('Company name is required'),
  motherMobile: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Must be exactly 10 digits')
    .required('Mother\'s mobile is required'),
  motherEmail: yup.string().email('Invalid email').required('Mother\'s email is required'),
  motherSalary: yup.number().positive().required('Mother\'s salary is required'),
  
  // Address
  addressLine1: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  pincode: yup
    .string()
    .matches(/^[0-9]{6}$/, 'Must be exactly 6 digits')
    .required('Pincode is required'),
  
  // Student Details
  childFirstName: yup.string().required('Child\'s first name is required'),
  childSurname: yup.string().required('Child\'s surname is required'),
  childDOB: yup.date().required('Date of birth is required').max(new Date(), 'Date cannot be in future'),
  childGender: yup.string().required('Gender is required'),
  category: yup.string().required('Category is required'),
  
  // Academic Details
  preferredBoard: yup.string().required('Board is required'),
  preferredBranch: yup.string().required('Branch is required'),
  academicYear: yup.string().required('Academic year is required'),
  classGrade: yup.string().required('Class/Grade is required'),
  hostelRequired: yup.string().required('Please select hostel requirement'),
  previousSchool: yup.string().when('classGrade', {
    is: (val) => val && !['Nursery', 'LKG', 'UKG'].includes(val),
    then: () => yup.string().required('Previous school name is required'),
    otherwise: () => yup.string(),
  }),
  
  // Evaluation Details
  evaluationMode: yup.string().required('Evaluation mode is required'),
  timeSlot: yup.string().required('Time slot is required'),
});

const steps = ['Parent Information', 'Student Information', 'Academic Preferences', 'Review & Submit'];

const AdmissionForm = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [files, setFiles] = useState({
    fatherSalarySlip: null,
    motherSalarySlip: null,
    childPhoto: null,
    childIdProof: null,
    reportCard: null,
  });

  const {
    control,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(admissionSchema),
    mode: 'onBlur',
    defaultValues: {
      hostelRequired: 'no',
      evaluationMode: 'offline',
      country: 'India',
    },
  });

  const hostelRequired = watch('hostelRequired');
  const classGrade = watch('classGrade');

  const handleFileChange = (fieldName, event) => {
    const file = event.target.files[0];
    if (file) {
      setFiles(prev => ({ ...prev, [fieldName]: file }));
    }
  };

  const handleNext = async () => {
    let fieldsToValidate = [];
    
    switch (activeStep) {
      case 0: // Parent Information
        fieldsToValidate = [
          'fatherFirstName', 'fatherLastName', 'fatherOccupation', 'fatherCompany',
          'fatherMobile', 'fatherEmail', 'fatherSalary',
          'motherFirstName', 'motherLastName', 'motherOccupation', 'motherCompany',
          'motherMobile', 'motherEmail', 'motherSalary',
          'addressLine1', 'city', 'state', 'pincode'
        ];
        break;
      case 1: // Student Information
        fieldsToValidate = [
          'childFirstName', 'childSurname', 'childDOB', 'childGender', 'category'
        ];
        break;
      case 2: // Academic Preferences
        fieldsToValidate = [
          'preferredBoard', 'preferredBranch', 'academicYear', 'classGrade',
          'hostelRequired', 'evaluationMode', 'timeSlot'
        ];
        if (!['Nursery', 'LKG', 'UKG'].includes(classGrade)) {
          fieldsToValidate.push('previousSchool');
        }
        break;
      default:
        break;
    }

    const isStepValid = await trigger(fieldsToValidate);
    
    if (isStepValid) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    
    try {
      // Create FormData for file uploads
      const formData = new FormData();
      
      // Append all form fields
      Object.keys(data).forEach(key => {
        formData.append(key, data[key]);
      });
      
      // Append files
      Object.keys(files).forEach(key => {
        if (files[key]) {
          formData.append(key, files[key]);
        }
      });

      // Submit to API
      const response = await axios.post('/api/admission/apply', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setApplicationId(response.data.applicationId);
      toast.success('Application submitted successfully!');
      setActiveStep(4); // Move to success step
      
    } catch (error) {
      console.error('Error submitting application:', error);
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  const renderParentInformation = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom color="primary">
          Father's Information
        </Typography>
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="fatherFirstName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="First Name *"
              fullWidth
              error={!!errors.fatherFirstName}
              helperText={errors.fatherFirstName?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="fatherLastName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Last Name *"
              fullWidth
              error={!!errors.fatherLastName}
              helperText={errors.fatherLastName?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="fatherOccupation"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Occupation *"
              fullWidth
              error={!!errors.fatherOccupation}
              helperText={errors.fatherOccupation?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="fatherCompany"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Company/Organization *"
              fullWidth
              error={!!errors.fatherCompany}
              helperText={errors.fatherCompany?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="fatherMobile"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Mobile Number *"
              fullWidth
              error={!!errors.fatherMobile}
              helperText={errors.fatherMobile?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="fatherEmail"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email ID *"
              type="email"
              fullWidth
              error={!!errors.fatherEmail}
              helperText={errors.fatherEmail?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="fatherSalary"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Annual Salary (₹) *"
              type="number"
              fullWidth
              error={!!errors.fatherSalary}
              helperText={errors.fatherSalary?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Button
          variant="outlined"
          component="label"
          fullWidth
          startIcon={<UploadIcon />}
          sx={{ height: '56px' }}
        >
          Upload Salary Slip *
          <input
            type="file"
            hidden
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileChange('fatherSalarySlip', e)}
          />
        </Button>
        {files.fatherSalarySlip && (
          <Typography variant="caption" color="success.main">
            {files.fatherSalarySlip.name}
          </Typography>
        )}
      </Grid>

      <Grid item xs={12}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" gutterBottom color="primary">
          Mother's Information
        </Typography>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Controller
          name="motherFirstName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="First Name *"
              fullWidth
              error={!!errors.motherFirstName}
              helperText={errors.motherFirstName?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="motherLastName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Last Name *"
              fullWidth
              error={!!errors.motherLastName}
              helperText={errors.motherLastName?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="motherOccupation"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Occupation *"
              fullWidth
              error={!!errors.motherOccupation}
              helperText={errors.motherOccupation?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="motherCompany"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Company/Organization *"
              fullWidth
              error={!!errors.motherCompany}
              helperText={errors.motherCompany?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="motherMobile"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Mobile Number *"
              fullWidth
              error={!!errors.motherMobile}
              helperText={errors.motherMobile?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="motherEmail"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email ID *"
              type="email"
              fullWidth
              error={!!errors.motherEmail}
              helperText={errors.motherEmail?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="motherSalary"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Annual Salary (₹) *"
              type="number"
              fullWidth
              error={!!errors.motherSalary}
              helperText={errors.motherSalary?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Button
          variant="outlined"
          component="label"
          fullWidth
          startIcon={<UploadIcon />}
          sx={{ height: '56px' }}
        >
          Upload Salary Slip *
          <input
            type="file"
            hidden
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileChange('motherSalarySlip', e)}
          />
        </Button>
        {files.motherSalarySlip && (
          <Typography variant="caption" color="success.main">
            {files.motherSalarySlip.name}
          </Typography>
        )}
      </Grid>

      <Grid item xs={12}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" gutterBottom color="primary">
          Address Information
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Controller
          name="addressLine1"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Address Line 1 *"
              fullWidth
              error={!!errors.addressLine1}
              helperText={errors.addressLine1?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12}>
        <Controller
          name="addressLine2"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="Address Line 2"
              fullWidth
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="city"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="City *"
              fullWidth
              error={!!errors.city}
              helperText={errors.city?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="state"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.state}>
              <InputLabel>State *</InputLabel>
              <Select {...field} label="State *">
                <MenuItem value="Haryana">Haryana</MenuItem>
                <MenuItem value="Delhi">Delhi</MenuItem>
                <MenuItem value="Punjab">Punjab</MenuItem>
                <MenuItem value="Uttar Pradesh">Uttar Pradesh</MenuItem>
                {/* Add more states */}
              </Select>
              {errors.state && <FormHelperText>{errors.state.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="pincode"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="PIN Code *"
              fullWidth
              error={!!errors.pincode}
              helperText={errors.pincode?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          label="Country"
          value="India"
          fullWidth
          disabled
        />
      </Grid>
    </Grid>
  );

  const renderStudentInformation = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom color="primary">
          Child's Information
        </Typography>
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="childFirstName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="First Name *"
              fullWidth
              error={!!errors.childFirstName}
              helperText={errors.childFirstName?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="childSurname"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Surname *"
              fullWidth
              error={!!errors.childSurname}
              helperText={errors.childSurname?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="childDOB"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Date of Birth *"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              error={!!errors.childDOB}
              helperText={errors.childDOB?.message}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="childGender"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.childGender}>
              <InputLabel>Gender *</InputLabel>
              <Select {...field} label="Gender *">
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
              {errors.childGender && <FormHelperText>{errors.childGender.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.category}>
              <InputLabel>Category *</InputLabel>
              <Select {...field} label="Category *">
                <MenuItem value="General">General</MenuItem>
                <MenuItem value="Reserved">Reserved</MenuItem>
                <MenuItem value="Teachers Ward">Teacher's Ward</MenuItem>
                <MenuItem value="Scholarship">Scholarship</MenuItem>
                <MenuItem value="Sponsored">Sponsored</MenuItem>
                <MenuItem value="Sports Quota">Sports Quota</MenuItem>
                <MenuItem value="Military Service">Military Service</MenuItem>
              </Select>
              {errors.category && <FormHelperText>{errors.category.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="previousSchool"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={`Previous School Name ${!['Nursery', 'LKG', 'UKG'].includes(classGrade) ? '*' : ''}`}
              fullWidth
              error={!!errors.previousSchool}
              helperText={errors.previousSchool?.message}
            />
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" gutterBottom color="primary">
          Document Uploads
        </Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <Button
          variant="outlined"
          component="label"
          fullWidth
          startIcon={<UploadIcon />}
          sx={{ height: '56px' }}
        >
          Upload Child's Photo *
          <input
            type="file"
            hidden
            accept=".jpg,.jpeg,.png"
            onChange={(e) => handleFileChange('childPhoto', e)}
          />
        </Button>
        {files.childPhoto && (
          <Typography variant="caption" color="success.main">
            {files.childPhoto.name}
          </Typography>
        )}
      </Grid>

      <Grid item xs={12} md={6}>
        <Button
          variant="outlined"
          component="label"
          fullWidth
          startIcon={<UploadIcon />}
          sx={{ height: '56px' }}
        >
          Upload ID Proof (Birth Certificate) *
          <input
            type="file"
            hidden
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileChange('childIdProof', e)}
          />
        </Button>
        {files.childIdProof && (
          <Typography variant="caption" color="success.main">
            {files.childIdProof.name}
          </Typography>
        )}
      </Grid>

      {!['Nursery', 'LKG', 'UKG'].includes(classGrade) && (
        <Grid item xs={12} md={6}>
          <Button
            variant="outlined"
            component="label"
            fullWidth
            startIcon={<UploadIcon />}
            sx={{ height: '56px' }}
          >
            Upload Previous Year Report Card *
            <input
              type="file"
              hidden
              accept=".pdf"
              onChange={(e) => handleFileChange('reportCard', e)}
            />
          </Button>
          {files.reportCard && (
            <Typography variant="caption" color="success.main">
              {files.reportCard.name}
            </Typography>
          )}
        </Grid>
      )}
    </Grid>
  );

  const renderAcademicPreferences = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom color="primary">
          Academic Preferences
        </Typography>
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="preferredBoard"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.preferredBoard}>
              <InputLabel>Preferred Board *</InputLabel>
              <Select {...field} label="Preferred Board *">
                <MenuItem value="CBSE">CBSE</MenuItem>
                <MenuItem value="ICSE">ICSE</MenuItem>
                <MenuItem value="IGCSE">IGCSE</MenuItem>
                <MenuItem value="IB">IB (International Baccalaureate)</MenuItem>
                <MenuItem value="State Board">State Board</MenuItem>
              </Select>
              {errors.preferredBoard && <FormHelperText>{errors.preferredBoard.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="preferredBranch"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.preferredBranch}>
              <InputLabel>Preferred Branch/Campus *</InputLabel>
              <Select {...field} label="Preferred Branch/Campus *">
                <MenuItem value="Gurugram - Main Campus">Gurugram - Main Campus</MenuItem>
                <MenuItem value="Gurugram - South Campus">Gurugram - South Campus</MenuItem>
                <MenuItem value="Delhi - North Campus">Delhi - North Campus</MenuItem>
              </Select>
              {errors.preferredBranch && <FormHelperText>{errors.preferredBranch.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="academicYear"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.academicYear}>
              <InputLabel>Academic Year *</InputLabel>
              <Select {...field} label="Academic Year *">
                <MenuItem value="2025-26">2025-26</MenuItem>
                <MenuItem value="2026-27">2026-27</MenuItem>
              </Select>
              {errors.academicYear && <FormHelperText>{errors.academicYear.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <Controller
          name="classGrade"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.classGrade}>
              <InputLabel>Class/Grade *</InputLabel>
              <Select {...field} label="Class/Grade *">
                <MenuItem value="Nursery">Nursery</MenuItem>
                <MenuItem value="LKG">LKG</MenuItem>
                <MenuItem value="UKG">UKG</MenuItem>
                <MenuItem value="Grade 1">Grade 1</MenuItem>
                <MenuItem value="Grade 2">Grade 2</MenuItem>
                <MenuItem value="Grade 3">Grade 3</MenuItem>
                <MenuItem value="Grade 4">Grade 4</MenuItem>
                <MenuItem value="Grade 5">Grade 5</MenuItem>
                <MenuItem value="Grade 6">Grade 6</MenuItem>
                <MenuItem value="Grade 7">Grade 7</MenuItem>
                <MenuItem value="Grade 8">Grade 8</MenuItem>
                <MenuItem value="Grade 9">Grade 9</MenuItem>
                <MenuItem value="Grade 10">Grade 10</MenuItem>
                <MenuItem value="Grade 11">Grade 11</MenuItem>
                <MenuItem value="Grade 12">Grade 12</MenuItem>
              </Select>
              {errors.classGrade && <FormHelperText>{errors.classGrade.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle1" gutterBottom color="primary">
          Hostel Requirement
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="hostelRequired"
          control={control}
          render={({ field }) => (
            <FormControl component="fieldset" error={!!errors.hostelRequired}>
              <RadioGroup row {...field}>
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
              </RadioGroup>
              {errors.hostelRequired && <FormHelperText>{errors.hostelRequired.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>

      {hostelRequired === 'yes' && (
        <Grid item xs={12} md={6}>
          <Controller
            name="hostelSharingType"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Sharing Type *</InputLabel>
                <Select {...field} label="Sharing Type *">
                  <MenuItem value="Single Sharing">Single Sharing</MenuItem>
                  <MenuItem value="Twin Sharing">Twin Sharing</MenuItem>
                  <MenuItem value="Multi Sharing">Multi Sharing</MenuItem>
                </Select>
              </FormControl>
            )}
          />
        </Grid>
      )}

      <Grid item xs={12}>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle1" gutterBottom color="primary">
          Evaluation Preferences
        </Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <Controller
          name="evaluationMode"
          control={control}
          render={({ field }) => (
            <FormControl component="fieldset" fullWidth error={!!errors.evaluationMode}>
              <Typography variant="body2" gutterBottom>
                Mode of Evaluation *
              </Typography>
              <RadioGroup {...field}>
                <FormControlLabel value="online" control={<Radio />} label="Online" />
                <FormControlLabel value="offline" control={<Radio />} label="Offline (Visit School)" />
              </RadioGroup>
              {errors.evaluationMode && <FormHelperText>{errors.evaluationMode.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <Controller
          name="timeSlot"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.timeSlot}>
              <InputLabel>Preferred Time Slot *</InputLabel>
              <Select {...field} label="Preferred Time Slot *">
                <MenuItem value="9:00 AM - 10:00 AM">9:00 AM - 10:00 AM</MenuItem>
                <MenuItem value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</MenuItem>
                <MenuItem value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</MenuItem>
                <MenuItem value="2:00 PM - 3:00 PM">2:00 PM - 3:00 PM</MenuItem>
                <MenuItem value="3:00 PM - 4:00 PM">3:00 PM - 4:00 PM</MenuItem>
                <MenuItem value="4:00 PM - 5:00 PM">4:00 PM - 5:00 PM</MenuItem>
              </Select>
              {errors.timeSlot && <FormHelperText>{errors.timeSlot.message}</FormHelperText>}
            </FormControl>
          )}
        />
      </Grid>
    </Grid>
  );

  const renderReview = () => {
    const formData = watch();
    
    return (
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Alert severity="info">
            Please review all the information carefully before submitting your application.
          </Alert>
        </Grid>
        
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom color="primary">
            Parent Information
          </Typography>
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
            <Typography><strong>Father:</strong> {formData.fatherFirstName} {formData.fatherLastName}</Typography>
            <Typography><strong>Email:</strong> {formData.fatherEmail}</Typography>
            <Typography><strong>Mobile:</strong> {formData.fatherMobile}</Typography>
            <Typography sx={{ mt: 2 }}><strong>Mother:</strong> {formData.motherFirstName} {formData.motherLastName}</Typography>
            <Typography><strong>Email:</strong> {formData.motherEmail}</Typography>
            <Typography><strong>Mobile:</strong> {formData.motherMobile}</Typography>
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom color="primary">
            Student Information
          </Typography>
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
            <Typography><strong>Name:</strong> {formData.childFirstName} {formData.childSurname}</Typography>
            <Typography><strong>Date of Birth:</strong> {formData.childDOB}</Typography>
            <Typography><strong>Gender:</strong> {formData.childGender}</Typography>
            <Typography><strong>Category:</strong> {formData.category}</Typography>
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom color="primary">
            Academic Preferences
          </Typography>
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
            <Typography><strong>Board:</strong> {formData.preferredBoard}</Typography>
            <Typography><strong>Branch:</strong> {formData.preferredBranch}</Typography>
            <Typography><strong>Academic Year:</strong> {formData.academicYear}</Typography>
            <Typography><strong>Class/Grade:</strong> {formData.classGrade}</Typography>
            <Typography><strong>Hostel:</strong> {formData.hostelRequired === 'yes' ? `Yes (${formData.hostelSharingType})` : 'No'}</Typography>
            <Typography><strong>Evaluation Mode:</strong> {formData.evaluationMode}</Typography>
            <Typography><strong>Time Slot:</strong> {formData.timeSlot}</Typography>
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom color="primary">
            Uploaded Documents
          </Typography>
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 1 }}>
            {Object.entries(files).map(([key, file]) => 
              file && (
                <Typography key={key}>
                  <strong>{key.replace(/([A-Z])/g, ' $1').trim()}:</strong> {file.name}
                </Typography>
              )
            )}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Alert severity="warning">
            Application Fee: ₹500 (Non-refundable)
            <br />
            You will be redirected to payment gateway after submission.
          </Alert>
        </Grid>
      </Grid>
    );
  };

  const renderSuccess = () => (
    <Box textAlign="center" py={4}>
      <Typography variant="h4" color="success.main" gutterBottom>
        Application Submitted Successfully!
      </Typography>
      <Typography variant="h6" gutterBottom>
        Your Application ID: <strong>{applicationId}</strong>
      </Typography>
      <Alert severity="success" sx={{ mt: 3, mb: 3 }}>
        A confirmation email has been sent to your registered email address with:
        <ul style={{ textAlign: 'left', marginTop: '10px' }}>
          <li>Application ID and payment receipt</li>
          <li>School brochure</li>
          <li>Evaluation schedule</li>
          <li>Next steps information</li>
        </ul>
      </Alert>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate('/')}
        sx={{ mt: 2 }}
      >
        Return to Home
      </Button>
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" align="center" gutterBottom color="primary">
            Admission Application Form
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary">
            Excellence Academy - Academic Year 2025-26
          </Typography>
        </Box>

        {activeStep < 4 && (
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          {activeStep === 0 && renderParentInformation()}
          {activeStep === 1 && renderStudentInformation()}
          {activeStep === 2 && renderAcademicPreferences()}
          {activeStep === 3 && renderReview()}
          {activeStep === 4 && renderSuccess()}

          {activeStep < 4 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                variant="outlined"
              >
                Back
              </Button>
              {activeStep === steps.length - 1 ? (
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} /> : <SendIcon />}
                >
                  {loading ? 'Submitting...' : 'Submit & Pay Fee'}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  variant="contained"
                  color="primary"
                >
                  Next
                </Button>
              )}
            </Box>
          )}
        </form>
      </Paper>
    </Container>
  );
};

export default AdmissionForm;
