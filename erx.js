const fs = require("fs");
const https = require("https");
const axios = require("axios");

// Path to your PKCS#12 file
const p12Path = "./client.p12";
const p12Password = "6bb#81K2L+qh"; // leave empty string if none

// HTTPS agent using PKCS#12
const agent = new https.Agent({
  pfx: fs.readFileSync(p12Path), // load the .p12 file
  passphrase: p12Password,       // password for .p12 (if any)
  minVersion: "TLSv1.2",         // force TLS 1.2
  maxVersion: "TLSv1.2",
  rejectUnauthorized: true,      // verify server certificate
});
console.log("HTTPS Agent created with PKCS#12 certificate.", agent.options.pfx ? "PFX loaded." : "No PFX.");

// Base64 Authorization header
const entityId = "XFB0D";

const authHeader = "Basic " + Buffer.from(entityId + ":").toString("base64");
console.log("Authorization Header:", authHeader);

const xmlPayload = `
<ePrescription xmlns="http://erx.com.au/integration/v1" xmlns:i="http://www.w3.org/2001/XMLSchema-instance">
	<SCID>2XFB0D1Z6880D2VJQ7</SCID>
	<GUID>8c8723b9-811e-4dd9-a71b-e8e5b1b28452</GUID>
	<CreatedDate>2022-03-30T09:38:43</CreatedDate>
	<OriginalGUID/>
	<NotificationConsentFlag>true</NotificationConsentFlag>
	<ETPIdentifiers>
		<CreatorConformanceId>CannabizEliteTest|1.0.0</CreatorConformanceId>
		<RepeatCreatorConformanceId/>
		<DispenserConformanceId/>
		<EPresUniqueNumber>2XFB0D1Z6880D2VJQ7</EPresUniqueNumber>
		<OriginalRepositorySoftUniqueId/>
		<RepositorySoftUniqueId/>
		<Uri>https://egw-etp-int-qrcode-web-au-se.azurewebsites.net/2XFB0D1Z6880D2VJQ7</Uri>
	</ETPIdentifiers>
	<Items>
		<Item>
			<Sequence>1</Sequence>
			<State>Active</State>
			<Content>
				<Patient>
					<PatientUniqueID>1164</PatientUniqueID>
					<PatientNumber>1164</PatientNumber>
					<PatientFamilyName>Lama</PatientFamilyName>
					<PatientFirstName>Suraj</PatientFirstName>
					<PatientMedicareFamilyName/>
					<PatientMedicareFirstName/>
					<PatientTitle>MISS</PatientTitle>
					<PatientAddress1>28 FAITH ST</PatientAddress1>
					<PatientAddress2/>
					<PatientSuburb>PARRAMATTA</PatientSuburb>
					<PatientPostcode>2150</PatientPostcode>
					<PatientState>NSW</PatientState>
					<PatientSex>F</PatientSex>
					<PatientPhoneNumber>0</PatientPhoneNumber>
					<PatientMobileNumber>0</PatientMobileNumber>
					<PatientEmail/>
					<PatientMedicareNumber>5950073091</PatientMedicareNumber>
					<PatientMedicareSubNumerate>1</PatientMedicareSubNumerate>
					<PatientMedicareValidTo>2016-12-31</PatientMedicareValidTo>
					<Concession_PensionNumber/>
					<EntitlementNumber/>
					<DVANumber/>
					<DVACardColour/>
					<PatientBirthdate>1984-03-16</PatientBirthdate>
					<PatientCTGFlag>false</PatientCTGFlag>
					<PatientIHI>8003602345689155</PatientIHI>
					<PatientHospitalCategory>false</PatientHospitalCategory>
					<Patient_Reserved_01/>
					<Patient_Reserved_02/>
					<Patient_Reserved_03/>
					<Patient_Reserved_04/>
					<Patient_Reserved_05/>
				</Patient>
				<Clinician>
					<DoctorPrescriberNumber>469242</DoctorPrescriberNumber>
					<DoctorFirstName>Howard</DoctorFirstName>
					<DoctorFamilyName>Hertz</DoctorFamilyName>
					<DoctorProviderNumber>2145171X</DoctorProviderNumber>
					<DoctorMobileNumber>0</DoctorMobileNumber>
					<DoctorEmail>HowieHertz@superclinic.com.au</DoctorEmail>
					<PracticeName>Super Clinic</PracticeName>
					<PracticeAddress1>20 Trenerry Cres</PracticeAddress1>
					<PracticeAddress2/>
					<PracticeSuburb>ABBOTSFORD</PracticeSuburb>
					<PracticePostcode>3067</PracticePostcode>
					<PracticeState>VIC</PracticeState>
					<PracticeEmail>superclinic@superclinic.com.au</PracticeEmail>
					<DoctorPhoneNumber>1300700921</DoctorPhoneNumber>
					<DoctorFaxNumber>0</DoctorFaxNumber>
					<PrescribingSystemUsed>Best Practice</PrescribingSystemUsed>
					<PrescriberType>M</PrescriberType>
					<PrescriberHPIO>8003629900000429</PrescriberHPIO>
					<PrescriberHPII>8003614900014588</PrescriberHPII>
					<Clinician_Reserved_01/>
					<Clinician_Reserved_02/>
					<Clinician_Reserved_03/>
					<Clinician_Reserved_04/>
					<Clinician_Reserved_05/>
				</Clinician>
				<PrescribedItem>
					<PrescriptionDate>2022-03-30T00:00:00</PrescriptionDate>
					<ItemUniqueID>17</ItemUniqueID>
					<ItemTradeName>Karvea</ItemTradeName>
					<ItemGenericName>Irbesartan</ItemGenericName>
					<ItemForm>Tablet</ItemForm>
					<ItemStrength>150mg</ItemStrength>
					<ItemGenericIntention>B</ItemGenericIntention>
					<BrandSubstitutionNotAllowed>false</BrandSubstitutionNotAllowed>
					<PBSCode>8247C</PBSCode>
					<PBSManufacturerCode>SW</PBSManufacturerCode>
					<Quantity>30</Quantity>
					<UnusualQtyFlag>false</UnusualQtyFlag>
					<ItemBarcode>0</ItemBarcode>
					<RouteAdministration/>
					<NumberOfRepeatsAuthorised>5</NumberOfRepeatsAuthorised>
					<PBS-DVAAuthorityNumber>0</PBS-DVAAuthorityNumber>
					<PhoneApprovalAuthorityNumber/>
					<ScheduleNumber>4</ScheduleNumber>
					<PatientInstructions>1 Daily</PatientInstructions>
					<RepeatIntervals>0</RepeatIntervals>
					<DoctorNotes/>
					<ReasonForPrescribing/>
					<Regulation24>false</Regulation24>
					<IsExtemp>false</IsExtemp>
					<ExtemporaneousDescription/>
					<UnlistedItemRepatAuthority>false</UnlistedItemRepatAuthority>
					<PrivatePrescription>false</PrivatePrescription>
					<ScriptCTGAnnotation/>
					<AMT_MP/>
					<AMT_MPP/>
					<AMT_TPP/>
					<AMT_MPUU/>
					<AMT_TP/>
					<AMT_TPUU/>
					<AMT_CTPP/>
					<PrescribedItem_Reserved_01/>
					<PrescribedItem_Reserved_02/>
					<PrescribedItem_Reserved_03/>
					<PrescribedItem_Reserved_04/>
					<PrescribedItem_Reserved_05/>
					<TherapeuticGoodIdentificationCode/>
					<TherapeuticGoodIdentificationCodeSystem/>
					<TherapeuticGoodIdentificationCodeSystemName/>
					<TherapeuticGoodIdentificationCodeSystemVersion/>
					<TherapeuticGoodIdentificationDisplayName/>
					<AMT_CODE_SYSTEM/>
					<QuantityExtended/>
					<AMT_VERSION/>
					<PRIMARY_MEDICATION_CODE/>
					<RTACid/>
					<PrescriberScriptNumber>3005</PrescriberScriptNumber>
					<PrivacyStatement>true</PrivacyStatement>
					<EmergencySupply>true</EmergencySupply>
					<Annotations>
						<Annotation>
							<SupplyNumber>0</SupplyNumber>
							<Value>Dose 3 mg with water</Value>
						</Annotation>
					</Annotations>
					<ControlledSubstanceReference/>
					<SNOMED-CTReasonforPrescribe>0</SNOMED-CTReasonforPrescribe>
					<UnusualDoseFlag>false</UnusualDoseFlag>
				</PrescribedItem>
			</Content>
		</Item>
	</Items>
</ePrescription>
`;

const CANCEL = "$erx023"
const CREATE = "$erx001"
const CEASE = "$erx061"
const RETREIVE = "$erx049"
const scid = "2XFB0D1Z6880D2VJQ7"; // replace with your actual SCID

(async () => {
  try {
    const { data, status } = await axios.get(
    //   "https://integration-api.erx.com.au/eprescriptions/2XFB0D1Z6880D2VJQ7/$erx023", 
	`https://integration-api.erx.com.au/eprescriptions/${scid}/${RETREIVE}`,
    // xmlPayload,
      {
        httpsAgent: agent,
        headers: {
    	// "Content-Type": "application/xml",
          Accept: "application/xml;v=2024-03",
          Authorization: authHeader,
          "User-Agent": "CannabizEliteTest|1.0.0"
        },
      }
    );

    console.log("Status:", status);
    console.log("Response:", data);
  } catch (err) {
    console.error("Error:", err.response?.status, err.response?.data || err.message);
  }
})();
