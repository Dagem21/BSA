export interface IFD001Item {
    Code: string;
    Value: string;
    _description: string;
    _dataType?: string;
    _required?: boolean;
}

export interface IFD001JsonData {
    ReturnKey: string;
    InstCode: string;
    FinYear: number;
    StartDate: string;
    EndDate: string;
    ReturnItemsList: IFD001Item[];
}

export const IFD001_REGIONS = [
    "A/A",
    "Afar",
    "Amhara",
    "B/G",
    "CERS",
    "D/D",
    "Gambella",
    "Harari",
    "Oromia",
    "SERS",
    "Sidama",
    "Somali",
    "SWERS",
    "Tigray",
    "Not Specified",
    "Total"
] as const;

export interface IFD001ItemMeta {
    code: string;
    desc: string;
    row: number;
    col: number;
    region: string;
    section: string;
    isTotal: boolean;
}

export const IFD001_DESCRIPTIONS: IFD001ItemMeta[] = [
    {
        "code": "IFD001_00001",
        "desc": "Wadiah Savings_Total_Male_A/A",
        "row": 9,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00002",
        "desc": "Wadiah Savings_Total_Male_Afar",
        "row": 9,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00003",
        "desc": "Wadiah Savings_Total_Male_Amhara",
        "row": 9,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00004",
        "desc": "Wadiah Savings_Total_Male_B/G",
        "row": 9,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00005",
        "desc": "Wadiah Savings_Total_Male_CERS",
        "row": 9,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00006",
        "desc": "Wadiah Savings_Total_Male_D/D",
        "row": 9,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00007",
        "desc": "Wadiah Savings_Total_Male_Gambella",
        "row": 9,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00008",
        "desc": "Wadiah Savings_Total_Male_Harari",
        "row": 9,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00009",
        "desc": "Wadiah Savings_Total_Male_Oromia",
        "row": 9,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00010",
        "desc": "Wadiah Savings_Total_Male_SERS",
        "row": 9,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00011",
        "desc": "Wadiah Savings_Total_Male_Sidama",
        "row": 9,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00012",
        "desc": "Wadiah Savings_Total_Male_Somali",
        "row": 9,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00013",
        "desc": "Wadiah Savings_Total_Male_SWERS",
        "row": 9,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00014",
        "desc": "Wadiah Savings_Total_Male_Tigray",
        "row": 9,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00015",
        "desc": "Wadiah Savings_Total_Male_Not Specified",
        "row": 9,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00016",
        "desc": "Wadiah Savings_Total_Male_Total",
        "row": 9,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00017",
        "desc": "Wadiah Savings_Total_Female_A/A",
        "row": 8,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00018",
        "desc": "Wadiah Savings_Total_Female_Afar",
        "row": 8,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00019",
        "desc": "Wadiah Savings_Total_Female_Amhara",
        "row": 8,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00020",
        "desc": "Wadiah Savings_Total_Female_B/G",
        "row": 8,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00021",
        "desc": "Wadiah Savings_Total_Female_CERS",
        "row": 8,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00022",
        "desc": "Wadiah Savings_Total_Female_D/D",
        "row": 8,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00023",
        "desc": "Wadiah Savings_Total_Female_Gambella",
        "row": 8,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00024",
        "desc": "Wadiah Savings_Total_Female_Harari",
        "row": 8,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00025",
        "desc": "Wadiah Savings_Total_Female_Oromia",
        "row": 8,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00026",
        "desc": "Wadiah Savings_Total_Female_SERS",
        "row": 8,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00027",
        "desc": "Wadiah Savings_Total_Female_Sidama",
        "row": 8,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00028",
        "desc": "Wadiah Savings_Total_Female_Somali",
        "row": 8,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00029",
        "desc": "Wadiah Savings_Total_Female_SWERS",
        "row": 8,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00030",
        "desc": "Wadiah Savings_Total_Female_Tigray",
        "row": 8,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00031",
        "desc": "Wadiah Savings_Total_Female_Not Specified",
        "row": 8,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00032",
        "desc": "Wadiah Savings_Total_Female_Total",
        "row": 8,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00033",
        "desc": "Wadiah Savings_Total_Not Specified_A/A",
        "row": 11,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00034",
        "desc": "Wadiah Savings_Total_Not Specified_Afar",
        "row": 11,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00035",
        "desc": "Wadiah Savings_Total_Not Specified_Amhara",
        "row": 11,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00036",
        "desc": "Wadiah Savings_Total_Not Specified_B/G",
        "row": 11,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00037",
        "desc": "Wadiah Savings_Total_Not Specified_CERS",
        "row": 11,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00038",
        "desc": "Wadiah Savings_Total_Not Specified_D/D",
        "row": 11,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00039",
        "desc": "Wadiah Savings_Total_Not Specified_Gambella",
        "row": 11,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00040",
        "desc": "Wadiah Savings_Total_Not Specified_Harari",
        "row": 11,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00041",
        "desc": "Wadiah Savings_Total_Not Specified_Oromia",
        "row": 11,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00042",
        "desc": "Wadiah Savings_Total_Not Specified_SERS",
        "row": 11,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00043",
        "desc": "Wadiah Savings_Total_Not Specified_Sidama",
        "row": 11,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00044",
        "desc": "Wadiah Savings_Total_Not Specified_Somali",
        "row": 11,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00045",
        "desc": "Wadiah Savings_Total_Not Specified_SWERS",
        "row": 11,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00046",
        "desc": "Wadiah Savings_Total_Not Specified_Tigray",
        "row": 11,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00047",
        "desc": "Wadiah Savings_Total_Not Specified_Not Specified",
        "row": 11,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00048",
        "desc": "Wadiah Savings_Total_Not Specified_Total",
        "row": 11,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00049",
        "desc": "Wadiah Savings_Total_Business/Enterprise_A/A",
        "row": 7,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00050",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Afar",
        "row": 7,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00051",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Amhara",
        "row": 7,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00052",
        "desc": "Wadiah Savings_Total_Business/Enterprise_B/G",
        "row": 7,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00053",
        "desc": "Wadiah Savings_Total_Business/Enterprise_CERS",
        "row": 7,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00054",
        "desc": "Wadiah Savings_Total_Business/Enterprise_D/D",
        "row": 7,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00055",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Gambella",
        "row": 7,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00056",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Harari",
        "row": 7,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00057",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Oromia",
        "row": 7,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00058",
        "desc": "Wadiah Savings_Total_Business/Enterprise_SERS",
        "row": 7,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00059",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Sidama",
        "row": 7,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00060",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Somali",
        "row": 7,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00061",
        "desc": "Wadiah Savings_Total_Business/Enterprise_SWERS",
        "row": 7,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00062",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Tigray",
        "row": 7,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00063",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Not Specified",
        "row": 7,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00064",
        "desc": "Wadiah Savings_Total_Business/Enterprise_Total",
        "row": 7,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00065",
        "desc": "Wadiah Savings_Total_Non Business entity_A/A",
        "row": 10,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00066",
        "desc": "Wadiah Savings_Total_Non Business entity_Afar",
        "row": 10,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00067",
        "desc": "Wadiah Savings_Total_Non Business entity_Amhara",
        "row": 10,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00068",
        "desc": "Wadiah Savings_Total_Non Business entity_B/G",
        "row": 10,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00069",
        "desc": "Wadiah Savings_Total_Non Business entity_CERS",
        "row": 10,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00070",
        "desc": "Wadiah Savings_Total_Non Business entity_D/D",
        "row": 10,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00071",
        "desc": "Wadiah Savings_Total_Non Business entity_Gambella",
        "row": 10,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00072",
        "desc": "Wadiah Savings_Total_Non Business entity_Harari",
        "row": 10,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00073",
        "desc": "Wadiah Savings_Total_Non Business entity_Oromia",
        "row": 10,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00074",
        "desc": "Wadiah Savings_Total_Non Business entity_SERS",
        "row": 10,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00075",
        "desc": "Wadiah Savings_Total_Non Business entity_Sidama",
        "row": 10,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00076",
        "desc": "Wadiah Savings_Total_Non Business entity_Somali",
        "row": 10,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00077",
        "desc": "Wadiah Savings_Total_Non Business entity_SWERS",
        "row": 10,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00078",
        "desc": "Wadiah Savings_Total_Non Business entity_Tigray",
        "row": 10,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00079",
        "desc": "Wadiah Savings_Total_Non Business entity_Not Specified",
        "row": 10,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00080",
        "desc": "Wadiah Savings_Total_Non Business entity_Total",
        "row": 10,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00081",
        "desc": "Wadiah Savings Accounts_Total_A/A",
        "row": 12,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00082",
        "desc": "Wadiah Savings Accounts_Total_Afar",
        "row": 12,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00083",
        "desc": "Wadiah Savings Accounts_Total_Amhara",
        "row": 12,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00084",
        "desc": "Wadiah Savings Accounts_Total_B/G",
        "row": 12,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00085",
        "desc": "Wadiah Savings Accounts_Total_CERS",
        "row": 12,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00086",
        "desc": "Wadiah Savings Accounts_Total_D/D",
        "row": 12,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00087",
        "desc": "Wadiah Savings Accounts_Total_Gambella",
        "row": 12,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00088",
        "desc": "Wadiah Savings Accounts_Total_Harari",
        "row": 12,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00089",
        "desc": "Wadiah Savings Accounts_Total_Oromia",
        "row": 12,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00090",
        "desc": "Wadiah Savings Accounts_Total_SERS",
        "row": 12,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00091",
        "desc": "Wadiah Savings Accounts_Total_Sidama",
        "row": 12,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00092",
        "desc": "Wadiah Savings Accounts_Total_Somali",
        "row": 12,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00093",
        "desc": "Wadiah Savings Accounts_Total_SWERS",
        "row": 12,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00094",
        "desc": "Wadiah Savings Accounts_Total_Tigray",
        "row": 12,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00095",
        "desc": "Wadiah Savings Accounts_Total_Not Specified",
        "row": 12,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00096",
        "desc": "Wadiah Savings Accounts_Total_Total",
        "row": 12,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings Accounts",
        "isTotal": true
    },
    {
        "code": "IFD001_00097",
        "desc": "Wadiah Savings_Active_Male_A/A",
        "row": 15,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00098",
        "desc": "Wadiah Savings_Active_Male_Afar",
        "row": 15,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00099",
        "desc": "Wadiah Savings_Active_Male_Amhara",
        "row": 15,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00100",
        "desc": "Wadiah Savings_Active_Male_B/G",
        "row": 15,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00101",
        "desc": "Wadiah Savings_Active_Male_CERS",
        "row": 15,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00102",
        "desc": "Wadiah Savings_Active_Male_D/D",
        "row": 15,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00103",
        "desc": "Wadiah Savings_Active_Male_Gambella",
        "row": 15,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00104",
        "desc": "Wadiah Savings_Active_Male_Harari",
        "row": 15,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00105",
        "desc": "Wadiah Savings_Active_Male_Oromia",
        "row": 15,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00106",
        "desc": "Wadiah Savings_Active_Male_SERS",
        "row": 15,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00107",
        "desc": "Wadiah Savings_Active_Male_Sidama",
        "row": 15,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00108",
        "desc": "Wadiah Savings_Active_Male_Somali",
        "row": 15,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00109",
        "desc": "Wadiah Savings_Active_Male_SWERS",
        "row": 15,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00110",
        "desc": "Wadiah Savings_Active_Male_Tigray",
        "row": 15,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00111",
        "desc": "Wadiah Savings_Active_Male_Not Specified",
        "row": 15,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00112",
        "desc": "Wadiah Savings_Active_Male_Total",
        "row": 15,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00113",
        "desc": "Wadiah Savings_Active_Female_A/A",
        "row": 14,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00114",
        "desc": "Wadiah Savings_Active_Female_Afar",
        "row": 14,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00115",
        "desc": "Wadiah Savings_Active_Female_Amhara",
        "row": 14,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00116",
        "desc": "Wadiah Savings_Active_Female_B/G",
        "row": 14,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00117",
        "desc": "Wadiah Savings_Active_Female_CERS",
        "row": 14,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00118",
        "desc": "Wadiah Savings_Active_Female_D/D",
        "row": 14,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00119",
        "desc": "Wadiah Savings_Active_Female_Gambella",
        "row": 14,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00120",
        "desc": "Wadiah Savings_Active_Female_Harari",
        "row": 14,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00121",
        "desc": "Wadiah Savings_Active_Female_Oromia",
        "row": 14,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00122",
        "desc": "Wadiah Savings_Active_Female_SERS",
        "row": 14,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00123",
        "desc": "Wadiah Savings_Active_Female_Sidama",
        "row": 14,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00124",
        "desc": "Wadiah Savings_Active_Female_Somali",
        "row": 14,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00125",
        "desc": "Wadiah Savings_Active_Female_SWERS",
        "row": 14,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00126",
        "desc": "Wadiah Savings_Active_Female_Tigray",
        "row": 14,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00127",
        "desc": "Wadiah Savings_Active_Female_Not Specified",
        "row": 14,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00128",
        "desc": "Wadiah Savings_Active_Female_Total",
        "row": 14,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00129",
        "desc": "Wadiah Savings_Active_Not Specified_A/A",
        "row": 17,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00130",
        "desc": "Wadiah Savings_Active_Not Specified_Afar",
        "row": 17,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00131",
        "desc": "Wadiah Savings_Active_Not Specified_Amhara",
        "row": 17,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00132",
        "desc": "Wadiah Savings_Active_Not Specified_B/G",
        "row": 17,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00133",
        "desc": "Wadiah Savings_Active_Not Specified_CERS",
        "row": 17,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00134",
        "desc": "Wadiah Savings_Active_Not Specified_D/D",
        "row": 17,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00135",
        "desc": "Wadiah Savings_Active_Not Specified_Gambella",
        "row": 17,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00136",
        "desc": "Wadiah Savings_Active_Not Specified_Harari",
        "row": 17,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00137",
        "desc": "Wadiah Savings_Active_Not Specified_Oromia",
        "row": 17,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00138",
        "desc": "Wadiah Savings_Active_Not Specified_SERS",
        "row": 17,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00139",
        "desc": "Wadiah Savings_Active_Not Specified_Sidama",
        "row": 17,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00140",
        "desc": "Wadiah Savings_Active_Not Specified_Somali",
        "row": 17,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00141",
        "desc": "Wadiah Savings_Active_Not Specified_SWERS",
        "row": 17,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00142",
        "desc": "Wadiah Savings_Active_Not Specified_Tigray",
        "row": 17,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00143",
        "desc": "Wadiah Savings_Active_Not Specified_Not Specified",
        "row": 17,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00144",
        "desc": "Wadiah Savings_Active_Not Specified_Total",
        "row": 17,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00145",
        "desc": "Wadiah Savings_Active_Business/Enterprise_A/A",
        "row": 13,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00146",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Afar",
        "row": 13,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00147",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Amhara",
        "row": 13,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00148",
        "desc": "Wadiah Savings_Active_Business/Enterprise_B/G",
        "row": 13,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00149",
        "desc": "Wadiah Savings_Active_Business/Enterprise_CERS",
        "row": 13,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00150",
        "desc": "Wadiah Savings_Active_Business/Enterprise_D/D",
        "row": 13,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00151",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Gambella",
        "row": 13,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00152",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Harari",
        "row": 13,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00153",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Oromia",
        "row": 13,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00154",
        "desc": "Wadiah Savings_Active_Business/Enterprise_SERS",
        "row": 13,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00155",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Sidama",
        "row": 13,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00156",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Somali",
        "row": 13,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00157",
        "desc": "Wadiah Savings_Active_Business/Enterprise_SWERS",
        "row": 13,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00158",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Tigray",
        "row": 13,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00159",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Not Specified",
        "row": 13,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00160",
        "desc": "Wadiah Savings_Active_Business/Enterprise_Total",
        "row": 13,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00161",
        "desc": "Wadiah Savings_Active_Non Business entity_A/A",
        "row": 16,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00162",
        "desc": "Wadiah Savings_Active_Non Business entity_Afar",
        "row": 16,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00163",
        "desc": "Wadiah Savings_Active_Non Business entity_Amhara",
        "row": 16,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00164",
        "desc": "Wadiah Savings_Active_Non Business entity_B/G",
        "row": 16,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00165",
        "desc": "Wadiah Savings_Active_Non Business entity_CERS",
        "row": 16,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00166",
        "desc": "Wadiah Savings_Active_Non Business entity_D/D",
        "row": 16,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00167",
        "desc": "Wadiah Savings_Active_Non Business entity_Gambella",
        "row": 16,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00168",
        "desc": "Wadiah Savings_Active_Non Business entity_Harari",
        "row": 16,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00169",
        "desc": "Wadiah Savings_Active_Non Business entity_Oromia",
        "row": 16,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00170",
        "desc": "Wadiah Savings_Active_Non Business entity_SERS",
        "row": 16,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00171",
        "desc": "Wadiah Savings_Active_Non Business entity_Sidama",
        "row": 16,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00172",
        "desc": "Wadiah Savings_Active_Non Business entity_Somali",
        "row": 16,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00173",
        "desc": "Wadiah Savings_Active_Non Business entity_SWERS",
        "row": 16,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00174",
        "desc": "Wadiah Savings_Active_Non Business entity_Tigray",
        "row": 16,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00175",
        "desc": "Wadiah Savings_Active_Non Business entity_Not Specified",
        "row": 16,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00176",
        "desc": "Wadiah Savings_Active_Non Business entity_Total",
        "row": 16,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00177",
        "desc": "Wadiah Savings_Active_Total_A/A",
        "row": 18,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00178",
        "desc": "Wadiah Savings_Active_Total_Afar",
        "row": 18,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00179",
        "desc": "Wadiah Savings_Active_Total_Amhara",
        "row": 18,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00180",
        "desc": "Wadiah Savings_Active_Total_B/G",
        "row": 18,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00181",
        "desc": "Wadiah Savings_Active_Total_CERS",
        "row": 18,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00182",
        "desc": "Wadiah Savings_Active_Total_D/D",
        "row": 18,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00183",
        "desc": "Wadiah Savings_Active_Total_Gambella",
        "row": 18,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00184",
        "desc": "Wadiah Savings_Active_Total_Harari",
        "row": 18,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00185",
        "desc": "Wadiah Savings_Active_Total_Oromia",
        "row": 18,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00186",
        "desc": "Wadiah Savings_Active_Total_SERS",
        "row": 18,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00187",
        "desc": "Wadiah Savings_Active_Total_Sidama",
        "row": 18,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00188",
        "desc": "Wadiah Savings_Active_Total_Somali",
        "row": 18,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00189",
        "desc": "Wadiah Savings_Active_Total_SWERS",
        "row": 18,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00190",
        "desc": "Wadiah Savings_Active_Total_Tigray",
        "row": 18,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00191",
        "desc": "Wadiah Savings_Active_Total_Not Specified",
        "row": 18,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00192",
        "desc": "Wadiah Savings_Active_Total_Total",
        "row": 18,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00193",
        "desc": "Wadiah Savings_Inactive_Total_A/A",
        "row": 19,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00194",
        "desc": "Wadiah Savings_Inactive_Total_Afar",
        "row": 19,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00195",
        "desc": "Wadiah Savings_Inactive_Total_Amhara",
        "row": 19,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00196",
        "desc": "Wadiah Savings_Inactive_Total_B/G",
        "row": 19,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00197",
        "desc": "Wadiah Savings_Inactive_Total_CERS",
        "row": 19,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00198",
        "desc": "Wadiah Savings_Inactive_Total_D/D",
        "row": 19,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00199",
        "desc": "Wadiah Savings_Inactive_Total_Gambella",
        "row": 19,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00200",
        "desc": "Wadiah Savings_Inactive_Total_Harari",
        "row": 19,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00201",
        "desc": "Wadiah Savings_Inactive_Total_Oromia",
        "row": 19,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00202",
        "desc": "Wadiah Savings_Inactive_Total_SERS",
        "row": 19,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00203",
        "desc": "Wadiah Savings_Inactive_Total_Sidama",
        "row": 19,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00204",
        "desc": "Wadiah Savings_Inactive_Total_Somali",
        "row": 19,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00205",
        "desc": "Wadiah Savings_Inactive_Total_SWERS",
        "row": 19,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00206",
        "desc": "Wadiah Savings_Inactive_Total_Tigray",
        "row": 19,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00207",
        "desc": "Wadiah Savings_Inactive_Total_Not Specified",
        "row": 19,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00208",
        "desc": "Wadiah Savings_Inactive_Total_Total",
        "row": 19,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00209",
        "desc": "Wadiah Savings_Age_<18_A/A",
        "row": 23,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00210",
        "desc": "Wadiah Savings_Age_<18_Afar",
        "row": 23,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00211",
        "desc": "Wadiah Savings_Age_<18_Amhara",
        "row": 23,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00212",
        "desc": "Wadiah Savings_Age_<18_B/G",
        "row": 23,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00213",
        "desc": "Wadiah Savings_Age_<18_CERS",
        "row": 23,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00214",
        "desc": "Wadiah Savings_Age_<18_D/D",
        "row": 23,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00215",
        "desc": "Wadiah Savings_Age_<18_Gambella",
        "row": 23,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00216",
        "desc": "Wadiah Savings_Age_<18_Harari",
        "row": 23,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00217",
        "desc": "Wadiah Savings_Age_<18_Oromia",
        "row": 23,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00218",
        "desc": "Wadiah Savings_Age_<18_SERS",
        "row": 23,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00219",
        "desc": "Wadiah Savings_Age_<18_Sidama",
        "row": 23,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00220",
        "desc": "Wadiah Savings_Age_<18_Somali",
        "row": 23,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00221",
        "desc": "Wadiah Savings_Age_<18_SWERS",
        "row": 23,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00222",
        "desc": "Wadiah Savings_Age_<18_Tigray",
        "row": 23,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00223",
        "desc": "Wadiah Savings_Age_<18_Not Specified",
        "row": 23,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00224",
        "desc": "Wadiah Savings_Age_<18_Total",
        "row": 23,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00225",
        "desc": "Wadiah Savings_Age_18-35_A/A",
        "row": 21,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00226",
        "desc": "Wadiah Savings_Age_18-35_Afar",
        "row": 21,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00227",
        "desc": "Wadiah Savings_Age_18-35_Amhara",
        "row": 21,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00228",
        "desc": "Wadiah Savings_Age_18-35_B/G",
        "row": 21,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00229",
        "desc": "Wadiah Savings_Age_18-35_CERS",
        "row": 21,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00230",
        "desc": "Wadiah Savings_Age_18-35_D/D",
        "row": 21,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00231",
        "desc": "Wadiah Savings_Age_18-35_Gambella",
        "row": 21,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00232",
        "desc": "Wadiah Savings_Age_18-35_Harari",
        "row": 21,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00233",
        "desc": "Wadiah Savings_Age_18-35_Oromia",
        "row": 21,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00234",
        "desc": "Wadiah Savings_Age_18-35_SERS",
        "row": 21,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00235",
        "desc": "Wadiah Savings_Age_18-35_Sidama",
        "row": 21,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00236",
        "desc": "Wadiah Savings_Age_18-35_Somali",
        "row": 21,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00237",
        "desc": "Wadiah Savings_Age_18-35_SWERS",
        "row": 21,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00238",
        "desc": "Wadiah Savings_Age_18-35_Tigray",
        "row": 21,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00239",
        "desc": "Wadiah Savings_Age_18-35_Not Specified",
        "row": 21,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00240",
        "desc": "Wadiah Savings_Age_18-35_Total",
        "row": 21,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00241",
        "desc": "Wadiah Savings_Age_36-60_A/A",
        "row": 22,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00242",
        "desc": "Wadiah Savings_Age_36-60_Afar",
        "row": 22,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00243",
        "desc": "Wadiah Savings_Age_36-60_Amhara",
        "row": 22,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00244",
        "desc": "Wadiah Savings_Age_36-60_B/G",
        "row": 22,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00245",
        "desc": "Wadiah Savings_Age_36-60_CERS",
        "row": 22,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00246",
        "desc": "Wadiah Savings_Age_36-60_D/D",
        "row": 22,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00247",
        "desc": "Wadiah Savings_Age_36-60_Gambella",
        "row": 22,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00248",
        "desc": "Wadiah Savings_Age_36-60_Harari",
        "row": 22,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00249",
        "desc": "Wadiah Savings_Age_36-60_Oromia",
        "row": 22,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00250",
        "desc": "Wadiah Savings_Age_36-60_SERS",
        "row": 22,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00251",
        "desc": "Wadiah Savings_Age_36-60_Sidama",
        "row": 22,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00252",
        "desc": "Wadiah Savings_Age_36-60_Somali",
        "row": 22,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00253",
        "desc": "Wadiah Savings_Age_36-60_SWERS",
        "row": 22,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00254",
        "desc": "Wadiah Savings_Age_36-60_Tigray",
        "row": 22,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00255",
        "desc": "Wadiah Savings_Age_36-60_Not Specified",
        "row": 22,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00256",
        "desc": "Wadiah Savings_Age_36-60_Total",
        "row": 22,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00257",
        "desc": "Wadiah Savings_Age_>60_A/A",
        "row": 24,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00258",
        "desc": "Wadiah Savings_Age_>60_Afar",
        "row": 24,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00259",
        "desc": "Wadiah Savings_Age_>60_Amhara",
        "row": 24,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00260",
        "desc": "Wadiah Savings_Age_>60_B/G",
        "row": 24,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00261",
        "desc": "Wadiah Savings_Age_>60_CERS",
        "row": 24,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00262",
        "desc": "Wadiah Savings_Age_>60_D/D",
        "row": 24,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00263",
        "desc": "Wadiah Savings_Age_>60_Gambella",
        "row": 24,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00264",
        "desc": "Wadiah Savings_Age_>60_Harari",
        "row": 24,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00265",
        "desc": "Wadiah Savings_Age_>60_Oromia",
        "row": 24,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00266",
        "desc": "Wadiah Savings_Age_>60_SERS",
        "row": 24,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00267",
        "desc": "Wadiah Savings_Age_>60_Sidama",
        "row": 24,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00268",
        "desc": "Wadiah Savings_Age_>60_Somali",
        "row": 24,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00269",
        "desc": "Wadiah Savings_Age_>60_SWERS",
        "row": 24,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00270",
        "desc": "Wadiah Savings_Age_>60_Tigray",
        "row": 24,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00271",
        "desc": "Wadiah Savings_Age_>60_Not Specified",
        "row": 24,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00272",
        "desc": "Wadiah Savings_Age_>60_Total",
        "row": 24,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00273",
        "desc": "Wadiah Savings_Age_Not Specified_A/A",
        "row": 25,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00274",
        "desc": "Wadiah Savings_Age_Not Specified_Afar",
        "row": 25,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00275",
        "desc": "Wadiah Savings_Age_Not Specified_Amhara",
        "row": 25,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00276",
        "desc": "Wadiah Savings_Age_Not Specified_B/G",
        "row": 25,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00277",
        "desc": "Wadiah Savings_Age_Not Specified_CERS",
        "row": 25,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00278",
        "desc": "Wadiah Savings_Age_Not Specified_D/D",
        "row": 25,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00279",
        "desc": "Wadiah Savings_Age_Not Specified_Gambella",
        "row": 25,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00280",
        "desc": "Wadiah Savings_Age_Not Specified_Harari",
        "row": 25,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00281",
        "desc": "Wadiah Savings_Age_Not Specified_Oromia",
        "row": 25,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00282",
        "desc": "Wadiah Savings_Age_Not Specified_SERS",
        "row": 25,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00283",
        "desc": "Wadiah Savings_Age_Not Specified_Sidama",
        "row": 25,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00284",
        "desc": "Wadiah Savings_Age_Not Specified_Somali",
        "row": 25,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00285",
        "desc": "Wadiah Savings_Age_Not Specified_SWERS",
        "row": 25,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00286",
        "desc": "Wadiah Savings_Age_Not Specified_Tigray",
        "row": 25,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00287",
        "desc": "Wadiah Savings_Age_Not Specified_Not Specified",
        "row": 25,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00288",
        "desc": "Wadiah Savings_Age_Not Specified_Total",
        "row": 25,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00289",
        "desc": "Wadiah Savings_Age_Total_A/A",
        "row": 26,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00290",
        "desc": "Wadiah Savings_Age_Total_Afar",
        "row": 26,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00291",
        "desc": "Wadiah Savings_Age_Total_Amhara",
        "row": 26,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00292",
        "desc": "Wadiah Savings_Age_Total_B/G",
        "row": 26,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00293",
        "desc": "Wadiah Savings_Age_Total_CERS",
        "row": 26,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00294",
        "desc": "Wadiah Savings_Age_Total_D/D",
        "row": 26,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00295",
        "desc": "Wadiah Savings_Age_Total_Gambella",
        "row": 26,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00296",
        "desc": "Wadiah Savings_Age_Total_Harari",
        "row": 26,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00297",
        "desc": "Wadiah Savings_Age_Total_Oromia",
        "row": 26,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00298",
        "desc": "Wadiah Savings_Age_Total_SERS",
        "row": 26,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00299",
        "desc": "Wadiah Savings_Age_Total_Sidama",
        "row": 26,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00300",
        "desc": "Wadiah Savings_Age_Total_Somali",
        "row": 26,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00301",
        "desc": "Wadiah Savings_Age_Total_SWERS",
        "row": 26,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00302",
        "desc": "Wadiah Savings_Age_Total_Tigray",
        "row": 26,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00303",
        "desc": "Wadiah Savings_Age_Total_Not Specified",
        "row": 26,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00304",
        "desc": "Wadiah Savings_Age_Total_Total",
        "row": 26,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00305",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_A/A",
        "row": 28,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00306",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Afar",
        "row": 28,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00307",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Amhara",
        "row": 28,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00308",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_B/G",
        "row": 28,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00309",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_CERS",
        "row": 28,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00310",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_D/D",
        "row": 28,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00311",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Gambella",
        "row": 28,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00312",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Harari",
        "row": 28,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00313",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Oromia",
        "row": 28,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00314",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_SERS",
        "row": 28,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00315",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Sidama",
        "row": 28,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00316",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Somali",
        "row": 28,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00317",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_SWERS",
        "row": 28,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00318",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Tigray",
        "row": 28,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00319",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Not Specified",
        "row": 28,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00320",
        "desc": "Wadiah Savings_Location_Regional Capital / Chartered City_Total",
        "row": 28,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00321",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_A/A",
        "row": 29,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00322",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Afar",
        "row": 29,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00323",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Amhara",
        "row": 29,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00324",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_B/G",
        "row": 29,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00325",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_CERS",
        "row": 29,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00326",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_D/D",
        "row": 29,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00327",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Gambella",
        "row": 29,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00328",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Harari",
        "row": 29,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00329",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Oromia",
        "row": 29,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00330",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_SERS",
        "row": 29,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00331",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Sidama",
        "row": 29,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00332",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Somali",
        "row": 29,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00333",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_SWERS",
        "row": 29,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00334",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Tigray",
        "row": 29,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00335",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Not Specified",
        "row": 29,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00336",
        "desc": "Wadiah Savings_Location_Other Urban Centres (Towns)_Total",
        "row": 29,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00337",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_A/A",
        "row": 30,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00338",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Afar",
        "row": 30,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00339",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Amhara",
        "row": 30,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00340",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_B/G",
        "row": 30,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00341",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_CERS",
        "row": 30,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00342",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_D/D",
        "row": 30,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00343",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Gambella",
        "row": 30,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00344",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Harari",
        "row": 30,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00345",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Oromia",
        "row": 30,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00346",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_SERS",
        "row": 30,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00347",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Sidama",
        "row": 30,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00348",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Somali",
        "row": 30,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00349",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_SWERS",
        "row": 30,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00350",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Tigray",
        "row": 30,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00351",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Not Specified",
        "row": 30,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00352",
        "desc": "Wadiah Savings_Location_Rural Areas and Other Localities_Total",
        "row": 30,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00353",
        "desc": "Wadiah Savings_Location_Total_A/A",
        "row": 31,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00354",
        "desc": "Wadiah Savings_Location_Total_Afar",
        "row": 31,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00355",
        "desc": "Wadiah Savings_Location_Total_Amhara",
        "row": 31,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00356",
        "desc": "Wadiah Savings_Location_Total_B/G",
        "row": 31,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00357",
        "desc": "Wadiah Savings_Location_Total_CERS",
        "row": 31,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00358",
        "desc": "Wadiah Savings_Location_Total_D/D",
        "row": 31,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00359",
        "desc": "Wadiah Savings_Location_Total_Gambella",
        "row": 31,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00360",
        "desc": "Wadiah Savings_Location_Total_Harari",
        "row": 31,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00361",
        "desc": "Wadiah Savings_Location_Total_Oromia",
        "row": 31,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00362",
        "desc": "Wadiah Savings_Location_Total_SERS",
        "row": 31,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00363",
        "desc": "Wadiah Savings_Location_Total_Sidama",
        "row": 31,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00364",
        "desc": "Wadiah Savings_Location_Total_Somali",
        "row": 31,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00365",
        "desc": "Wadiah Savings_Location_Total_SWERS",
        "row": 31,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00366",
        "desc": "Wadiah Savings_Location_Total_Tigray",
        "row": 31,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00367",
        "desc": "Wadiah Savings_Location_Total_Not Specified",
        "row": 31,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings",
        "isTotal": false
    },
    {
        "code": "IFD001_00368",
        "desc": "Wadiah Savings_Location_Total_Total",
        "row": 31,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings",
        "isTotal": true
    },
    {
        "code": "IFD001_00369",
        "desc": "Amanah/Qard Demand/Current_Total_Male_A/A",
        "row": 35,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00370",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Afar",
        "row": 35,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00371",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Amhara",
        "row": 35,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00372",
        "desc": "Amanah/Qard Demand/Current_Total_Male_B/G",
        "row": 35,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00373",
        "desc": "Amanah/Qard Demand/Current_Total_Male_CERS",
        "row": 35,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00374",
        "desc": "Amanah/Qard Demand/Current_Total_Male_D/D",
        "row": 35,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00375",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Gambella",
        "row": 35,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00376",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Harari",
        "row": 35,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00377",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Oromia",
        "row": 35,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00378",
        "desc": "Amanah/Qard Demand/Current_Total_Male_SERS",
        "row": 35,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00379",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Sidama",
        "row": 35,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00380",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Somali",
        "row": 35,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00381",
        "desc": "Amanah/Qard Demand/Current_Total_Male_SWERS",
        "row": 35,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00382",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Tigray",
        "row": 35,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00383",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Not Specified",
        "row": 35,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00384",
        "desc": "Amanah/Qard Demand/Current_Total_Male_Total",
        "row": 35,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00385",
        "desc": "Amanah/Qard Demand/Current_Total_Female_A/A",
        "row": 34,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00386",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Afar",
        "row": 34,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00387",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Amhara",
        "row": 34,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00388",
        "desc": "Amanah/Qard Demand/Current_Total_Female_B/G",
        "row": 34,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00389",
        "desc": "Amanah/Qard Demand/Current_Total_Female_CERS",
        "row": 34,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00390",
        "desc": "Amanah/Qard Demand/Current_Total_Female_D/D",
        "row": 34,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00391",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Gambella",
        "row": 34,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00392",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Harari",
        "row": 34,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00393",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Oromia",
        "row": 34,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00394",
        "desc": "Amanah/Qard Demand/Current_Total_Female_SERS",
        "row": 34,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00395",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Sidama",
        "row": 34,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00396",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Somali",
        "row": 34,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00397",
        "desc": "Amanah/Qard Demand/Current_Total_Female_SWERS",
        "row": 34,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00398",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Tigray",
        "row": 34,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00399",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Not Specified",
        "row": 34,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00400",
        "desc": "Amanah/Qard Demand/Current_Total_Female_Total",
        "row": 34,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00401",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_A/A",
        "row": 37,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00402",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Afar",
        "row": 37,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00403",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Amhara",
        "row": 37,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00404",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_B/G",
        "row": 37,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00405",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_CERS",
        "row": 37,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00406",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_D/D",
        "row": 37,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00407",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Gambella",
        "row": 37,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00408",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Harari",
        "row": 37,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00409",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Oromia",
        "row": 37,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00410",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_SERS",
        "row": 37,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00411",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Sidama",
        "row": 37,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00412",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Somali",
        "row": 37,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00413",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_SWERS",
        "row": 37,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00414",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Tigray",
        "row": 37,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00415",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Not Specified",
        "row": 37,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00416",
        "desc": "Amanah/Qard Demand/Current_Total_Not Specified_Total",
        "row": 37,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00417",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_A/A",
        "row": 33,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00418",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Afar",
        "row": 33,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00419",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Amhara",
        "row": 33,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00420",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_B/G",
        "row": 33,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00421",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_CERS",
        "row": 33,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00422",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_D/D",
        "row": 33,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00423",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Gambella",
        "row": 33,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00424",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Harari",
        "row": 33,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00425",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Oromia",
        "row": 33,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00426",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_SERS",
        "row": 33,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00427",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Sidama",
        "row": 33,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00428",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Somali",
        "row": 33,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00429",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_SWERS",
        "row": 33,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00430",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Tigray",
        "row": 33,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00431",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Not Specified",
        "row": 33,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00432",
        "desc": "Amanah/Qard Demand/Current_Total_Business/Enterprise_Total",
        "row": 33,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00433",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_A/A",
        "row": 36,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00434",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Afar",
        "row": 36,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00435",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Amhara",
        "row": 36,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00436",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_B/G",
        "row": 36,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00437",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_CERS",
        "row": 36,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00438",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_D/D",
        "row": 36,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00439",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Gambella",
        "row": 36,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00440",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Harari",
        "row": 36,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00441",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Oromia",
        "row": 36,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00442",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_SERS",
        "row": 36,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00443",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Sidama",
        "row": 36,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00444",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Somali",
        "row": 36,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00445",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_SWERS",
        "row": 36,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00446",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Tigray",
        "row": 36,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00447",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Not Specified",
        "row": 36,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00448",
        "desc": "Amanah/Qard Demand/Current_Total_Non Business entity_Total",
        "row": 36,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00449",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_A/A",
        "row": 38,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00450",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Afar",
        "row": 38,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00451",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Amhara",
        "row": 38,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00452",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_B/G",
        "row": 38,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00453",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_CERS",
        "row": 38,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00454",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_D/D",
        "row": 38,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00455",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Gambella",
        "row": 38,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00456",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Harari",
        "row": 38,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00457",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Oromia",
        "row": 38,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00458",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_SERS",
        "row": 38,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00459",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Sidama",
        "row": 38,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00460",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Somali",
        "row": 38,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00461",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_SWERS",
        "row": 38,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00462",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Tigray",
        "row": 38,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00463",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Not Specified",
        "row": 38,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00464",
        "desc": "Amanah/Qard Demand/Current Accounts_Total_Total",
        "row": 38,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current Accounts",
        "isTotal": true
    },
    {
        "code": "IFD001_00465",
        "desc": "Amanah/Qard Demand/Current_Active_Male_A/A",
        "row": 41,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00466",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Afar",
        "row": 41,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00467",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Amhara",
        "row": 41,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00468",
        "desc": "Amanah/Qard Demand/Current_Active_Male_B/G",
        "row": 41,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00469",
        "desc": "Amanah/Qard Demand/Current_Active_Male_CERS",
        "row": 41,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00470",
        "desc": "Amanah/Qard Demand/Current_Active_Male_D/D",
        "row": 41,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00471",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Gambella",
        "row": 41,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00472",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Harari",
        "row": 41,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00473",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Oromia",
        "row": 41,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00474",
        "desc": "Amanah/Qard Demand/Current_Active_Male_SERS",
        "row": 41,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00475",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Sidama",
        "row": 41,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00476",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Somali",
        "row": 41,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00477",
        "desc": "Amanah/Qard Demand/Current_Active_Male_SWERS",
        "row": 41,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00478",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Tigray",
        "row": 41,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00479",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Not Specified",
        "row": 41,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00480",
        "desc": "Amanah/Qard Demand/Current_Active_Male_Total",
        "row": 41,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00481",
        "desc": "Amanah/Qard Demand/Current_Active_Female_A/A",
        "row": 40,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00482",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Afar",
        "row": 40,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00483",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Amhara",
        "row": 40,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00484",
        "desc": "Amanah/Qard Demand/Current_Active_Female_B/G",
        "row": 40,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00485",
        "desc": "Amanah/Qard Demand/Current_Active_Female_CERS",
        "row": 40,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00486",
        "desc": "Amanah/Qard Demand/Current_Active_Female_D/D",
        "row": 40,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00487",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Gambella",
        "row": 40,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00488",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Harari",
        "row": 40,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00489",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Oromia",
        "row": 40,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00490",
        "desc": "Amanah/Qard Demand/Current_Active_Female_SERS",
        "row": 40,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00491",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Sidama",
        "row": 40,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00492",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Somali",
        "row": 40,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00493",
        "desc": "Amanah/Qard Demand/Current_Active_Female_SWERS",
        "row": 40,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00494",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Tigray",
        "row": 40,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00495",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Not Specified",
        "row": 40,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00496",
        "desc": "Amanah/Qard Demand/Current_Active_Female_Total",
        "row": 40,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00497",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_A/A",
        "row": 43,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00498",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Afar",
        "row": 43,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00499",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Amhara",
        "row": 43,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00500",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_B/G",
        "row": 43,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00501",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_CERS",
        "row": 43,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00502",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_D/D",
        "row": 43,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00503",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Gambella",
        "row": 43,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00504",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Harari",
        "row": 43,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00505",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Oromia",
        "row": 43,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00506",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_SERS",
        "row": 43,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00507",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Sidama",
        "row": 43,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00508",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Somali",
        "row": 43,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00509",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_SWERS",
        "row": 43,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00510",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Tigray",
        "row": 43,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00511",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Not Specified",
        "row": 43,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00512",
        "desc": "Amanah/Qard Demand/Current_Active_Not Specified_Total",
        "row": 43,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00513",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_A/A",
        "row": 39,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00514",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Afar",
        "row": 39,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00515",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Amhara",
        "row": 39,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00516",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_B/G",
        "row": 39,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00517",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_CERS",
        "row": 39,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00518",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_D/D",
        "row": 39,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00519",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Gambella",
        "row": 39,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00520",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Harari",
        "row": 39,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00521",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Oromia",
        "row": 39,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00522",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_SERS",
        "row": 39,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00523",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Sidama",
        "row": 39,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00524",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Somali",
        "row": 39,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00525",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_SWERS",
        "row": 39,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00526",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Tigray",
        "row": 39,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00527",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Not Specified",
        "row": 39,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00528",
        "desc": "Amanah/Qard Demand/Current_Active_Business/Enterprise_Total",
        "row": 39,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00529",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_A/A",
        "row": 42,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00530",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Afar",
        "row": 42,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00531",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Amhara",
        "row": 42,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00532",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_B/G",
        "row": 42,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00533",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_CERS",
        "row": 42,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00534",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_D/D",
        "row": 42,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00535",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Gambella",
        "row": 42,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00536",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Harari",
        "row": 42,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00537",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Oromia",
        "row": 42,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00538",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_SERS",
        "row": 42,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00539",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Sidama",
        "row": 42,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00540",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Somali",
        "row": 42,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00541",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_SWERS",
        "row": 42,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00542",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Tigray",
        "row": 42,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00543",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Not Specified",
        "row": 42,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00544",
        "desc": "Amanah/Qard Demand/Current_Active_Non Business entity_Total",
        "row": 42,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00545",
        "desc": "Amanah/Qard Demand/Current_Active_Total_A/A",
        "row": 44,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00546",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Afar",
        "row": 44,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00547",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Amhara",
        "row": 44,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00548",
        "desc": "Amanah/Qard Demand/Current_Active_Total_B/G",
        "row": 44,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00549",
        "desc": "Amanah/Qard Demand/Current_Active_Total_CERS",
        "row": 44,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00550",
        "desc": "Amanah/Qard Demand/Current_Active_Total_D/D",
        "row": 44,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00551",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Gambella",
        "row": 44,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00552",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Harari",
        "row": 44,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00553",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Oromia",
        "row": 44,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00554",
        "desc": "Amanah/Qard Demand/Current_Active_Total_SERS",
        "row": 44,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00555",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Sidama",
        "row": 44,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00556",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Somali",
        "row": 44,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00557",
        "desc": "Amanah/Qard Demand/Current_Active_Total_SWERS",
        "row": 44,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00558",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Tigray",
        "row": 44,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00559",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Not Specified",
        "row": 44,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00560",
        "desc": "Amanah/Qard Demand/Current_Active_Total_Total",
        "row": 44,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00561",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_A/A",
        "row": 45,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00562",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Afar",
        "row": 45,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00563",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Amhara",
        "row": 45,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00564",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_B/G",
        "row": 45,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00565",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_CERS",
        "row": 45,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00566",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_D/D",
        "row": 45,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00567",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Gambella",
        "row": 45,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00568",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Harari",
        "row": 45,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00569",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Oromia",
        "row": 45,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00570",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_SERS",
        "row": 45,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00571",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Sidama",
        "row": 45,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00572",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Somali",
        "row": 45,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00573",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_SWERS",
        "row": 45,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00574",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Tigray",
        "row": 45,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00575",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Not Specified",
        "row": 45,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00576",
        "desc": "Amanah/Qard Demand/Current_Inactive_Total_Total",
        "row": 45,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00577",
        "desc": "Amanah/Qard Demand/Current_Age_<18_A/A",
        "row": 49,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00578",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Afar",
        "row": 49,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00579",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Amhara",
        "row": 49,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00580",
        "desc": "Amanah/Qard Demand/Current_Age_<18_B/G",
        "row": 49,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00581",
        "desc": "Amanah/Qard Demand/Current_Age_<18_CERS",
        "row": 49,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00582",
        "desc": "Amanah/Qard Demand/Current_Age_<18_D/D",
        "row": 49,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00583",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Gambella",
        "row": 49,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00584",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Harari",
        "row": 49,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00585",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Oromia",
        "row": 49,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00586",
        "desc": "Amanah/Qard Demand/Current_Age_<18_SERS",
        "row": 49,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00587",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Sidama",
        "row": 49,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00588",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Somali",
        "row": 49,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00589",
        "desc": "Amanah/Qard Demand/Current_Age_<18_SWERS",
        "row": 49,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00590",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Tigray",
        "row": 49,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00591",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Not Specified",
        "row": 49,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00592",
        "desc": "Amanah/Qard Demand/Current_Age_<18_Total",
        "row": 49,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00593",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_A/A",
        "row": 47,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00594",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Afar",
        "row": 47,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00595",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Amhara",
        "row": 47,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00596",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_B/G",
        "row": 47,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00597",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_CERS",
        "row": 47,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00598",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_D/D",
        "row": 47,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00599",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Gambella",
        "row": 47,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00600",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Harari",
        "row": 47,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00601",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Oromia",
        "row": 47,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00602",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_SERS",
        "row": 47,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00603",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Sidama",
        "row": 47,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00604",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Somali",
        "row": 47,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00605",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_SWERS",
        "row": 47,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00606",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Tigray",
        "row": 47,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00607",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Not Specified",
        "row": 47,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00608",
        "desc": "Amanah/Qard Demand/Current_Age_18-35_Total",
        "row": 47,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00609",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_A/A",
        "row": 48,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00610",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Afar",
        "row": 48,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00611",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Amhara",
        "row": 48,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00612",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_B/G",
        "row": 48,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00613",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_CERS",
        "row": 48,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00614",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_D/D",
        "row": 48,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00615",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Gambella",
        "row": 48,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00616",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Harari",
        "row": 48,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00617",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Oromia",
        "row": 48,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00618",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_SERS",
        "row": 48,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00619",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Sidama",
        "row": 48,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00620",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Somali",
        "row": 48,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00621",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_SWERS",
        "row": 48,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00622",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Tigray",
        "row": 48,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00623",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Not Specified",
        "row": 48,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00624",
        "desc": "Amanah/Qard Demand/Current_Age_36-60_Total",
        "row": 48,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00625",
        "desc": "Amanah/Qard Demand/Current_Age_>60_A/A",
        "row": 50,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00626",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Afar",
        "row": 50,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00627",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Amhara",
        "row": 50,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00628",
        "desc": "Amanah/Qard Demand/Current_Age_>60_B/G",
        "row": 50,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00629",
        "desc": "Amanah/Qard Demand/Current_Age_>60_CERS",
        "row": 50,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00630",
        "desc": "Amanah/Qard Demand/Current_Age_>60_D/D",
        "row": 50,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00631",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Gambella",
        "row": 50,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00632",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Harari",
        "row": 50,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00633",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Oromia",
        "row": 50,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00634",
        "desc": "Amanah/Qard Demand/Current_Age_>60_SERS",
        "row": 50,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00635",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Sidama",
        "row": 50,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00636",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Somali",
        "row": 50,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00637",
        "desc": "Amanah/Qard Demand/Current_Age_>60_SWERS",
        "row": 50,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00638",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Tigray",
        "row": 50,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00639",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Not Specified",
        "row": 50,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00640",
        "desc": "Amanah/Qard Demand/Current_Age_>60_Total",
        "row": 50,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00641",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_A/A",
        "row": 51,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00642",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Afar",
        "row": 51,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00643",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Amhara",
        "row": 51,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00644",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_B/G",
        "row": 51,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00645",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_CERS",
        "row": 51,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00646",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_D/D",
        "row": 51,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00647",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Gambella",
        "row": 51,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00648",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Harari",
        "row": 51,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00649",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Oromia",
        "row": 51,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00650",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_SERS",
        "row": 51,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00651",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Sidama",
        "row": 51,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00652",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Somali",
        "row": 51,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00653",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_SWERS",
        "row": 51,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00654",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Tigray",
        "row": 51,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00655",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Not Specified",
        "row": 51,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00656",
        "desc": "Amanah/Qard Demand/Current_Age_Not Specified_Total",
        "row": 51,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00657",
        "desc": "Amanah/Qard Demand/Current_Age_Total_A/A",
        "row": 52,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00658",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Afar",
        "row": 52,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00659",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Amhara",
        "row": 52,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00660",
        "desc": "Amanah/Qard Demand/Current_Age_Total_B/G",
        "row": 52,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00661",
        "desc": "Amanah/Qard Demand/Current_Age_Total_CERS",
        "row": 52,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00662",
        "desc": "Amanah/Qard Demand/Current_Age_Total_D/D",
        "row": 52,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00663",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Gambella",
        "row": 52,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00664",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Harari",
        "row": 52,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00665",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Oromia",
        "row": 52,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00666",
        "desc": "Amanah/Qard Demand/Current_Age_Total_SERS",
        "row": 52,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00667",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Sidama",
        "row": 52,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00668",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Somali",
        "row": 52,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00669",
        "desc": "Amanah/Qard Demand/Current_Age_Total_SWERS",
        "row": 52,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00670",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Tigray",
        "row": 52,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00671",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Not Specified",
        "row": 52,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00672",
        "desc": "Amanah/Qard Demand/Current_Age_Total_Total",
        "row": 52,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00673",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_A/A",
        "row": 54,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00674",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Afar",
        "row": 54,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00675",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Amhara",
        "row": 54,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00676",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_B/G",
        "row": 54,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00677",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_CERS",
        "row": 54,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00678",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_D/D",
        "row": 54,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00679",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Gambella",
        "row": 54,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00680",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Harari",
        "row": 54,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00681",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Oromia",
        "row": 54,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00682",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_SERS",
        "row": 54,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00683",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Sidama",
        "row": 54,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00684",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Somali",
        "row": 54,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00685",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_SWERS",
        "row": 54,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00686",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Tigray",
        "row": 54,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00687",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Not Specified",
        "row": 54,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00688",
        "desc": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City_Total",
        "row": 54,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00689",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_A/A",
        "row": 55,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00690",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Afar",
        "row": 55,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00691",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Amhara",
        "row": 55,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00692",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_B/G",
        "row": 55,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00693",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_CERS",
        "row": 55,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00694",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_D/D",
        "row": 55,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00695",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Gambella",
        "row": 55,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00696",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Harari",
        "row": 55,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00697",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Oromia",
        "row": 55,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00698",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_SERS",
        "row": 55,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00699",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Sidama",
        "row": 55,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00700",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Somali",
        "row": 55,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00701",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_SWERS",
        "row": 55,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00702",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Tigray",
        "row": 55,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00703",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Not Specified",
        "row": 55,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00704",
        "desc": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)_Total",
        "row": 55,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00705",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_A/A",
        "row": 56,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00706",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Afar",
        "row": 56,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00707",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Amhara",
        "row": 56,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00708",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_B/G",
        "row": 56,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00709",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_CERS",
        "row": 56,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00710",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_D/D",
        "row": 56,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00711",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Gambella",
        "row": 56,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00712",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Harari",
        "row": 56,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00713",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Oromia",
        "row": 56,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00714",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_SERS",
        "row": 56,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00715",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Sidama",
        "row": 56,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00716",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Somali",
        "row": 56,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00717",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_SWERS",
        "row": 56,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00718",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Tigray",
        "row": 56,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00719",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Not Specified",
        "row": 56,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00720",
        "desc": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities_Total",
        "row": 56,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00721",
        "desc": "Amanah/Qard Demand/Current_Location_Total_A/A",
        "row": 57,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00722",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Afar",
        "row": 57,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00723",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Amhara",
        "row": 57,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00724",
        "desc": "Amanah/Qard Demand/Current_Location_Total_B/G",
        "row": 57,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00725",
        "desc": "Amanah/Qard Demand/Current_Location_Total_CERS",
        "row": 57,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00726",
        "desc": "Amanah/Qard Demand/Current_Location_Total_D/D",
        "row": 57,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00727",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Gambella",
        "row": 57,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00728",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Harari",
        "row": 57,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00729",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Oromia",
        "row": 57,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00730",
        "desc": "Amanah/Qard Demand/Current_Location_Total_SERS",
        "row": 57,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00731",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Sidama",
        "row": 57,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00732",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Somali",
        "row": 57,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00733",
        "desc": "Amanah/Qard Demand/Current_Location_Total_SWERS",
        "row": 57,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00734",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Tigray",
        "row": 57,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00735",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Not Specified",
        "row": 57,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": false
    },
    {
        "code": "IFD001_00736",
        "desc": "Amanah/Qard Demand/Current_Location_Total_Total",
        "row": 57,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current",
        "isTotal": true
    },
    {
        "code": "IFD001_00737",
        "desc": "Mudarabah Time/Fixed_Total_Male_A/A",
        "row": 61,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00738",
        "desc": "Mudarabah Time/Fixed_Total_Male_Afar",
        "row": 61,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00739",
        "desc": "Mudarabah Time/Fixed_Total_Male_Amhara",
        "row": 61,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00740",
        "desc": "Mudarabah Time/Fixed_Total_Male_B/G",
        "row": 61,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00741",
        "desc": "Mudarabah Time/Fixed_Total_Male_CERS",
        "row": 61,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00742",
        "desc": "Mudarabah Time/Fixed_Total_Male_D/D",
        "row": 61,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00743",
        "desc": "Mudarabah Time/Fixed_Total_Male_Gambella",
        "row": 61,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00744",
        "desc": "Mudarabah Time/Fixed_Total_Male_Harari",
        "row": 61,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00745",
        "desc": "Mudarabah Time/Fixed_Total_Male_Oromia",
        "row": 61,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00746",
        "desc": "Mudarabah Time/Fixed_Total_Male_SERS",
        "row": 61,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00747",
        "desc": "Mudarabah Time/Fixed_Total_Male_Sidama",
        "row": 61,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00748",
        "desc": "Mudarabah Time/Fixed_Total_Male_Somali",
        "row": 61,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00749",
        "desc": "Mudarabah Time/Fixed_Total_Male_SWERS",
        "row": 61,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00750",
        "desc": "Mudarabah Time/Fixed_Total_Male_Tigray",
        "row": 61,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00751",
        "desc": "Mudarabah Time/Fixed_Total_Male_Not Specified",
        "row": 61,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00752",
        "desc": "Mudarabah Time/Fixed_Total_Male_Total",
        "row": 61,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00753",
        "desc": "Mudarabah Time/Fixed_Total_Female_A/A",
        "row": 60,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00754",
        "desc": "Mudarabah Time/Fixed_Total_Female_Afar",
        "row": 60,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00755",
        "desc": "Mudarabah Time/Fixed_Total_Female_Amhara",
        "row": 60,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00756",
        "desc": "Mudarabah Time/Fixed_Total_Female_B/G",
        "row": 60,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00757",
        "desc": "Mudarabah Time/Fixed_Total_Female_CERS",
        "row": 60,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00758",
        "desc": "Mudarabah Time/Fixed_Total_Female_D/D",
        "row": 60,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00759",
        "desc": "Mudarabah Time/Fixed_Total_Female_Gambella",
        "row": 60,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00760",
        "desc": "Mudarabah Time/Fixed_Total_Female_Harari",
        "row": 60,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00761",
        "desc": "Mudarabah Time/Fixed_Total_Female_Oromia",
        "row": 60,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00762",
        "desc": "Mudarabah Time/Fixed_Total_Female_SERS",
        "row": 60,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00763",
        "desc": "Mudarabah Time/Fixed_Total_Female_Sidama",
        "row": 60,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00764",
        "desc": "Mudarabah Time/Fixed_Total_Female_Somali",
        "row": 60,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00765",
        "desc": "Mudarabah Time/Fixed_Total_Female_SWERS",
        "row": 60,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00766",
        "desc": "Mudarabah Time/Fixed_Total_Female_Tigray",
        "row": 60,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00767",
        "desc": "Mudarabah Time/Fixed_Total_Female_Not Specified",
        "row": 60,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00768",
        "desc": "Mudarabah Time/Fixed_Total_Female_Total",
        "row": 60,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00769",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_A/A",
        "row": 0,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00770",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Afar",
        "row": 0,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00771",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Amhara",
        "row": 0,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00772",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_B/G",
        "row": 0,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00773",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_CERS",
        "row": 0,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00774",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_D/D",
        "row": 0,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00775",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Gambella",
        "row": 0,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00776",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Harari",
        "row": 0,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00777",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Oromia",
        "row": 0,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00778",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_SERS",
        "row": 0,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00779",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Sidama",
        "row": 0,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00780",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Somali",
        "row": 0,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00781",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_SWERS",
        "row": 0,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00782",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Tigray",
        "row": 0,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00783",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Not Specified",
        "row": 0,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00784",
        "desc": "Mudarabah Time/Fixed_Total_Not Specified_Total",
        "row": 0,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00785",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_A/A",
        "row": 59,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00786",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Afar",
        "row": 59,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00787",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Amhara",
        "row": 59,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00788",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_B/G",
        "row": 59,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00789",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_CERS",
        "row": 59,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00790",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_D/D",
        "row": 59,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00791",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Gambella",
        "row": 59,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00792",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Harari",
        "row": 59,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00793",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Oromia",
        "row": 59,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00794",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_SERS",
        "row": 59,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00795",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Sidama",
        "row": 59,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00796",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Somali",
        "row": 59,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00797",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_SWERS",
        "row": 59,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00798",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Tigray",
        "row": 59,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00799",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Not Specified",
        "row": 59,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00800",
        "desc": "Mudarabah Time/Fixed_Total_Business/Enterprise_Total",
        "row": 59,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00801",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_A/A",
        "row": 0,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00802",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Afar",
        "row": 0,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00803",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Amhara",
        "row": 0,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00804",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_B/G",
        "row": 0,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00805",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_CERS",
        "row": 0,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00806",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_D/D",
        "row": 0,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00807",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Gambella",
        "row": 0,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00808",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Harari",
        "row": 0,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00809",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Oromia",
        "row": 0,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00810",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_SERS",
        "row": 0,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00811",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Sidama",
        "row": 0,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00812",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Somali",
        "row": 0,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00813",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_SWERS",
        "row": 0,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00814",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Tigray",
        "row": 0,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00815",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Not Specified",
        "row": 0,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00816",
        "desc": "Mudarabah Time/Fixed_Total_Non Business entity_Total",
        "row": 0,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00817",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_A/A",
        "row": 62,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00818",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Afar",
        "row": 62,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00819",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Amhara",
        "row": 62,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00820",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_B/G",
        "row": 62,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00821",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_CERS",
        "row": 62,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00822",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_D/D",
        "row": 62,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00823",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Gambella",
        "row": 62,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00824",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Harari",
        "row": 62,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00825",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Oromia",
        "row": 62,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00826",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_SERS",
        "row": 62,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00827",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Sidama",
        "row": 62,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00828",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Somali",
        "row": 62,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00829",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_SWERS",
        "row": 62,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00830",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Tigray",
        "row": 62,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00831",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Not Specified",
        "row": 62,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_00832",
        "desc": "Mudarabah Time/Fixed Deposit Accounts_Total_Total",
        "row": 62,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "isTotal": true
    },
    {
        "code": "IFD001_00833",
        "desc": "Mudarabah Time/Fixed_Active_Male_A/A",
        "row": 65,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00834",
        "desc": "Mudarabah Time/Fixed_Active_Male_Afar",
        "row": 65,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00835",
        "desc": "Mudarabah Time/Fixed_Active_Male_Amhara",
        "row": 65,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00836",
        "desc": "Mudarabah Time/Fixed_Active_Male_B/G",
        "row": 65,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00837",
        "desc": "Mudarabah Time/Fixed_Active_Male_CERS",
        "row": 65,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00838",
        "desc": "Mudarabah Time/Fixed_Active_Male_D/D",
        "row": 65,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00839",
        "desc": "Mudarabah Time/Fixed_Active_Male_Gambella",
        "row": 65,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00840",
        "desc": "Mudarabah Time/Fixed_Active_Male_Harari",
        "row": 65,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00841",
        "desc": "Mudarabah Time/Fixed_Active_Male_Oromia",
        "row": 65,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00842",
        "desc": "Mudarabah Time/Fixed_Active_Male_SERS",
        "row": 65,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00843",
        "desc": "Mudarabah Time/Fixed_Active_Male_Sidama",
        "row": 65,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00844",
        "desc": "Mudarabah Time/Fixed_Active_Male_Somali",
        "row": 65,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00845",
        "desc": "Mudarabah Time/Fixed_Active_Male_SWERS",
        "row": 65,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00846",
        "desc": "Mudarabah Time/Fixed_Active_Male_Tigray",
        "row": 65,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00847",
        "desc": "Mudarabah Time/Fixed_Active_Male_Not Specified",
        "row": 65,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00848",
        "desc": "Mudarabah Time/Fixed_Active_Male_Total",
        "row": 65,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00849",
        "desc": "Mudarabah Time/Fixed_Active_Female_A/A",
        "row": 64,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00850",
        "desc": "Mudarabah Time/Fixed_Active_Female_Afar",
        "row": 64,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00851",
        "desc": "Mudarabah Time/Fixed_Active_Female_Amhara",
        "row": 64,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00852",
        "desc": "Mudarabah Time/Fixed_Active_Female_B/G",
        "row": 64,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00853",
        "desc": "Mudarabah Time/Fixed_Active_Female_CERS",
        "row": 64,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00854",
        "desc": "Mudarabah Time/Fixed_Active_Female_D/D",
        "row": 64,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00855",
        "desc": "Mudarabah Time/Fixed_Active_Female_Gambella",
        "row": 64,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00856",
        "desc": "Mudarabah Time/Fixed_Active_Female_Harari",
        "row": 64,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00857",
        "desc": "Mudarabah Time/Fixed_Active_Female_Oromia",
        "row": 64,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00858",
        "desc": "Mudarabah Time/Fixed_Active_Female_SERS",
        "row": 64,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00859",
        "desc": "Mudarabah Time/Fixed_Active_Female_Sidama",
        "row": 64,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00860",
        "desc": "Mudarabah Time/Fixed_Active_Female_Somali",
        "row": 64,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00861",
        "desc": "Mudarabah Time/Fixed_Active_Female_SWERS",
        "row": 64,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00862",
        "desc": "Mudarabah Time/Fixed_Active_Female_Tigray",
        "row": 64,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00863",
        "desc": "Mudarabah Time/Fixed_Active_Female_Not Specified",
        "row": 64,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00864",
        "desc": "Mudarabah Time/Fixed_Active_Female_Total",
        "row": 64,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00865",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_A/A",
        "row": 0,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00866",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Afar",
        "row": 0,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00867",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Amhara",
        "row": 0,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00868",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_B/G",
        "row": 0,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00869",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_CERS",
        "row": 0,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00870",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_D/D",
        "row": 0,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00871",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Gambella",
        "row": 0,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00872",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Harari",
        "row": 0,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00873",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Oromia",
        "row": 0,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00874",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_SERS",
        "row": 0,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00875",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Sidama",
        "row": 0,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00876",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Somali",
        "row": 0,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00877",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_SWERS",
        "row": 0,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00878",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Tigray",
        "row": 0,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00879",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Not Specified",
        "row": 0,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00880",
        "desc": "Mudarabah Time/Fixed_Active_Not Specified_Total",
        "row": 0,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00881",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_A/A",
        "row": 63,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00882",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Afar",
        "row": 63,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00883",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Amhara",
        "row": 63,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00884",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_B/G",
        "row": 63,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00885",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_CERS",
        "row": 63,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00886",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_D/D",
        "row": 63,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00887",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Gambella",
        "row": 63,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00888",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Harari",
        "row": 63,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00889",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Oromia",
        "row": 63,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00890",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_SERS",
        "row": 63,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00891",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Sidama",
        "row": 63,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00892",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Somali",
        "row": 63,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00893",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_SWERS",
        "row": 63,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00894",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Tigray",
        "row": 63,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00895",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Not Specified",
        "row": 63,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00896",
        "desc": "Mudarabah Time/Fixed_Active_Business/Enterprise_Total",
        "row": 63,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00897",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_A/A",
        "row": 0,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00898",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Afar",
        "row": 0,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00899",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Amhara",
        "row": 0,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00900",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_B/G",
        "row": 0,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00901",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_CERS",
        "row": 0,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00902",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_D/D",
        "row": 0,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00903",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Gambella",
        "row": 0,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00904",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Harari",
        "row": 0,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00905",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Oromia",
        "row": 0,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00906",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_SERS",
        "row": 0,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00907",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Sidama",
        "row": 0,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00908",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Somali",
        "row": 0,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00909",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_SWERS",
        "row": 0,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00910",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Tigray",
        "row": 0,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00911",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Not Specified",
        "row": 0,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00912",
        "desc": "Mudarabah Time/Fixed_Active_Non Business entity_Total",
        "row": 0,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00913",
        "desc": "Mudarabah Time/Fixed_Active_Total_A/A",
        "row": 66,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00914",
        "desc": "Mudarabah Time/Fixed_Active_Total_Afar",
        "row": 66,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00915",
        "desc": "Mudarabah Time/Fixed_Active_Total_Amhara",
        "row": 66,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00916",
        "desc": "Mudarabah Time/Fixed_Active_Total_B/G",
        "row": 66,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00917",
        "desc": "Mudarabah Time/Fixed_Active_Total_CERS",
        "row": 66,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00918",
        "desc": "Mudarabah Time/Fixed_Active_Total_D/D",
        "row": 66,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00919",
        "desc": "Mudarabah Time/Fixed_Active_Total_Gambella",
        "row": 66,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00920",
        "desc": "Mudarabah Time/Fixed_Active_Total_Harari",
        "row": 66,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00921",
        "desc": "Mudarabah Time/Fixed_Active_Total_Oromia",
        "row": 66,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00922",
        "desc": "Mudarabah Time/Fixed_Active_Total_SERS",
        "row": 66,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00923",
        "desc": "Mudarabah Time/Fixed_Active_Total_Sidama",
        "row": 66,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00924",
        "desc": "Mudarabah Time/Fixed_Active_Total_Somali",
        "row": 66,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00925",
        "desc": "Mudarabah Time/Fixed_Active_Total_SWERS",
        "row": 66,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00926",
        "desc": "Mudarabah Time/Fixed_Active_Total_Tigray",
        "row": 66,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00927",
        "desc": "Mudarabah Time/Fixed_Active_Total_Not Specified",
        "row": 66,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00928",
        "desc": "Mudarabah Time/Fixed_Active_Total_Total",
        "row": 66,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00929",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_A/A",
        "row": 67,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00930",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Afar",
        "row": 67,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00931",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Amhara",
        "row": 67,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00932",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_B/G",
        "row": 67,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00933",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_CERS",
        "row": 67,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00934",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_D/D",
        "row": 67,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00935",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Gambella",
        "row": 67,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00936",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Harari",
        "row": 67,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00937",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Oromia",
        "row": 67,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00938",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_SERS",
        "row": 67,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00939",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Sidama",
        "row": 67,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00940",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Somali",
        "row": 67,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00941",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_SWERS",
        "row": 67,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00942",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Tigray",
        "row": 67,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00943",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Not Specified",
        "row": 67,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00944",
        "desc": "Mudarabah Time/Fixed_Inactive_Total_Total",
        "row": 67,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00945",
        "desc": "Mudarabah Time/Fixed_Age_<18_A/A",
        "row": 0,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00946",
        "desc": "Mudarabah Time/Fixed_Age_<18_Afar",
        "row": 0,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00947",
        "desc": "Mudarabah Time/Fixed_Age_<18_Amhara",
        "row": 0,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00948",
        "desc": "Mudarabah Time/Fixed_Age_<18_B/G",
        "row": 0,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00949",
        "desc": "Mudarabah Time/Fixed_Age_<18_CERS",
        "row": 0,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00950",
        "desc": "Mudarabah Time/Fixed_Age_<18_D/D",
        "row": 0,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00951",
        "desc": "Mudarabah Time/Fixed_Age_<18_Gambella",
        "row": 0,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00952",
        "desc": "Mudarabah Time/Fixed_Age_<18_Harari",
        "row": 0,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00953",
        "desc": "Mudarabah Time/Fixed_Age_<18_Oromia",
        "row": 0,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00954",
        "desc": "Mudarabah Time/Fixed_Age_<18_SERS",
        "row": 0,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00955",
        "desc": "Mudarabah Time/Fixed_Age_<18_Sidama",
        "row": 0,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00956",
        "desc": "Mudarabah Time/Fixed_Age_<18_Somali",
        "row": 0,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00957",
        "desc": "Mudarabah Time/Fixed_Age_<18_SWERS",
        "row": 0,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00958",
        "desc": "Mudarabah Time/Fixed_Age_<18_Tigray",
        "row": 0,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00959",
        "desc": "Mudarabah Time/Fixed_Age_<18_Not Specified",
        "row": 0,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00960",
        "desc": "Mudarabah Time/Fixed_Age_<18_Total",
        "row": 0,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00961",
        "desc": "Mudarabah Time/Fixed_Age_18-35_A/A",
        "row": 69,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00962",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Afar",
        "row": 69,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00963",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Amhara",
        "row": 69,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00964",
        "desc": "Mudarabah Time/Fixed_Age_18-35_B/G",
        "row": 69,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00965",
        "desc": "Mudarabah Time/Fixed_Age_18-35_CERS",
        "row": 69,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00966",
        "desc": "Mudarabah Time/Fixed_Age_18-35_D/D",
        "row": 69,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00967",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Gambella",
        "row": 69,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00968",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Harari",
        "row": 69,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00969",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Oromia",
        "row": 69,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00970",
        "desc": "Mudarabah Time/Fixed_Age_18-35_SERS",
        "row": 69,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00971",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Sidama",
        "row": 69,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00972",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Somali",
        "row": 69,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00973",
        "desc": "Mudarabah Time/Fixed_Age_18-35_SWERS",
        "row": 69,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00974",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Tigray",
        "row": 69,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00975",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Not Specified",
        "row": 69,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00976",
        "desc": "Mudarabah Time/Fixed_Age_18-35_Total",
        "row": 69,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00977",
        "desc": "Mudarabah Time/Fixed_Age_36-60_A/A",
        "row": 70,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00978",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Afar",
        "row": 70,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00979",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Amhara",
        "row": 70,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00980",
        "desc": "Mudarabah Time/Fixed_Age_36-60_B/G",
        "row": 70,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00981",
        "desc": "Mudarabah Time/Fixed_Age_36-60_CERS",
        "row": 70,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00982",
        "desc": "Mudarabah Time/Fixed_Age_36-60_D/D",
        "row": 70,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00983",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Gambella",
        "row": 70,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00984",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Harari",
        "row": 70,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00985",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Oromia",
        "row": 70,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00986",
        "desc": "Mudarabah Time/Fixed_Age_36-60_SERS",
        "row": 70,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00987",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Sidama",
        "row": 70,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00988",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Somali",
        "row": 70,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00989",
        "desc": "Mudarabah Time/Fixed_Age_36-60_SWERS",
        "row": 70,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00990",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Tigray",
        "row": 70,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00991",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Not Specified",
        "row": 70,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00992",
        "desc": "Mudarabah Time/Fixed_Age_36-60_Total",
        "row": 70,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_00993",
        "desc": "Mudarabah Time/Fixed_Age_>60_A/A",
        "row": 71,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00994",
        "desc": "Mudarabah Time/Fixed_Age_>60_Afar",
        "row": 71,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00995",
        "desc": "Mudarabah Time/Fixed_Age_>60_Amhara",
        "row": 71,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00996",
        "desc": "Mudarabah Time/Fixed_Age_>60_B/G",
        "row": 71,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00997",
        "desc": "Mudarabah Time/Fixed_Age_>60_CERS",
        "row": 71,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00998",
        "desc": "Mudarabah Time/Fixed_Age_>60_D/D",
        "row": 71,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_00999",
        "desc": "Mudarabah Time/Fixed_Age_>60_Gambella",
        "row": 71,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01000",
        "desc": "Mudarabah Time/Fixed_Age_>60_Harari",
        "row": 71,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01001",
        "desc": "Mudarabah Time/Fixed_Age_>60_Oromia",
        "row": 71,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01002",
        "desc": "Mudarabah Time/Fixed_Age_>60_SERS",
        "row": 71,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01003",
        "desc": "Mudarabah Time/Fixed_Age_>60_Sidama",
        "row": 71,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01004",
        "desc": "Mudarabah Time/Fixed_Age_>60_Somali",
        "row": 71,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01005",
        "desc": "Mudarabah Time/Fixed_Age_>60_SWERS",
        "row": 71,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01006",
        "desc": "Mudarabah Time/Fixed_Age_>60_Tigray",
        "row": 71,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01007",
        "desc": "Mudarabah Time/Fixed_Age_>60_Not Specified",
        "row": 71,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01008",
        "desc": "Mudarabah Time/Fixed_Age_>60_Total",
        "row": 71,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_01009",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_A/A",
        "row": 72,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01010",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Afar",
        "row": 72,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01011",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Amhara",
        "row": 72,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01012",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_B/G",
        "row": 72,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01013",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_CERS",
        "row": 72,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01014",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_D/D",
        "row": 72,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01015",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Gambella",
        "row": 72,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01016",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Harari",
        "row": 72,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01017",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Oromia",
        "row": 72,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01018",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_SERS",
        "row": 72,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01019",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Sidama",
        "row": 72,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01020",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Somali",
        "row": 72,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01021",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_SWERS",
        "row": 72,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01022",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Tigray",
        "row": 72,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01023",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Not Specified",
        "row": 72,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01024",
        "desc": "Mudarabah Time/Fixed_Age_Not Specified_Total",
        "row": 72,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_01025",
        "desc": "Mudarabah Time/Fixed_Age_Total_A/A",
        "row": 73,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01026",
        "desc": "Mudarabah Time/Fixed_Age_Total_Afar",
        "row": 73,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01027",
        "desc": "Mudarabah Time/Fixed_Age_Total_Amhara",
        "row": 73,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01028",
        "desc": "Mudarabah Time/Fixed_Age_Total_B/G",
        "row": 73,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01029",
        "desc": "Mudarabah Time/Fixed_Age_Total_CERS",
        "row": 73,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01030",
        "desc": "Mudarabah Time/Fixed_Age_Total_D/D",
        "row": 73,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01031",
        "desc": "Mudarabah Time/Fixed_Age_Total_Gambella",
        "row": 73,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01032",
        "desc": "Mudarabah Time/Fixed_Age_Total_Harari",
        "row": 73,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01033",
        "desc": "Mudarabah Time/Fixed_Age_Total_Oromia",
        "row": 73,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01034",
        "desc": "Mudarabah Time/Fixed_Age_Total_SERS",
        "row": 73,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01035",
        "desc": "Mudarabah Time/Fixed_Age_Total_Sidama",
        "row": 73,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01036",
        "desc": "Mudarabah Time/Fixed_Age_Total_Somali",
        "row": 73,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01037",
        "desc": "Mudarabah Time/Fixed_Age_Total_SWERS",
        "row": 73,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01038",
        "desc": "Mudarabah Time/Fixed_Age_Total_Tigray",
        "row": 73,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01039",
        "desc": "Mudarabah Time/Fixed_Age_Total_Not Specified",
        "row": 73,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01040",
        "desc": "Mudarabah Time/Fixed_Age_Total_Total",
        "row": 73,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_01041",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_A/A",
        "row": 75,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01042",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Afar",
        "row": 75,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01043",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Amhara",
        "row": 75,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01044",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_B/G",
        "row": 75,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01045",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_CERS",
        "row": 75,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01046",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_D/D",
        "row": 75,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01047",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Gambella",
        "row": 75,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01048",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Harari",
        "row": 75,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01049",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Oromia",
        "row": 75,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01050",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_SERS",
        "row": 75,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01051",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Sidama",
        "row": 75,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01052",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Somali",
        "row": 75,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01053",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_SWERS",
        "row": 75,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01054",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Tigray",
        "row": 75,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01055",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Not Specified",
        "row": 75,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01056",
        "desc": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City_Total",
        "row": 75,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_01057",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_A/A",
        "row": 76,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01058",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Afar",
        "row": 76,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01059",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Amhara",
        "row": 76,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01060",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_B/G",
        "row": 76,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01061",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_CERS",
        "row": 76,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01062",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_D/D",
        "row": 76,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01063",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Gambella",
        "row": 76,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01064",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Harari",
        "row": 76,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01065",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Oromia",
        "row": 76,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01066",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_SERS",
        "row": 76,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01067",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Sidama",
        "row": 76,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01068",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Somali",
        "row": 76,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01069",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_SWERS",
        "row": 76,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01070",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Tigray",
        "row": 76,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01071",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Not Specified",
        "row": 76,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01072",
        "desc": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)_Total",
        "row": 76,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_01073",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_A/A",
        "row": 77,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01074",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Afar",
        "row": 77,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01075",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Amhara",
        "row": 77,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01076",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_B/G",
        "row": 77,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01077",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_CERS",
        "row": 77,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01078",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_D/D",
        "row": 77,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01079",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Gambella",
        "row": 77,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01080",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Harari",
        "row": 77,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01081",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Oromia",
        "row": 77,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01082",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_SERS",
        "row": 77,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01083",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Sidama",
        "row": 77,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01084",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Somali",
        "row": 77,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01085",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_SWERS",
        "row": 77,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01086",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Tigray",
        "row": 77,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01087",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Not Specified",
        "row": 77,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01088",
        "desc": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities_Total",
        "row": 77,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_01089",
        "desc": "Mudarabah Time/Fixed_Location_Total_A/A",
        "row": 78,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01090",
        "desc": "Mudarabah Time/Fixed_Location_Total_Afar",
        "row": 78,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01091",
        "desc": "Mudarabah Time/Fixed_Location_Total_Amhara",
        "row": 78,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01092",
        "desc": "Mudarabah Time/Fixed_Location_Total_B/G",
        "row": 78,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01093",
        "desc": "Mudarabah Time/Fixed_Location_Total_CERS",
        "row": 78,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01094",
        "desc": "Mudarabah Time/Fixed_Location_Total_D/D",
        "row": 78,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01095",
        "desc": "Mudarabah Time/Fixed_Location_Total_Gambella",
        "row": 78,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01096",
        "desc": "Mudarabah Time/Fixed_Location_Total_Harari",
        "row": 78,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01097",
        "desc": "Mudarabah Time/Fixed_Location_Total_Oromia",
        "row": 78,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01098",
        "desc": "Mudarabah Time/Fixed_Location_Total_SERS",
        "row": 78,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01099",
        "desc": "Mudarabah Time/Fixed_Location_Total_Sidama",
        "row": 78,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01100",
        "desc": "Mudarabah Time/Fixed_Location_Total_Somali",
        "row": 78,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01101",
        "desc": "Mudarabah Time/Fixed_Location_Total_SWERS",
        "row": 78,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01102",
        "desc": "Mudarabah Time/Fixed_Location_Total_Tigray",
        "row": 78,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01103",
        "desc": "Mudarabah Time/Fixed_Location_Total_Not Specified",
        "row": 78,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed",
        "isTotal": false
    },
    {
        "code": "IFD001_01104",
        "desc": "Mudarabah Time/Fixed_Location_Total_Total",
        "row": 78,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed",
        "isTotal": true
    },
    {
        "code": "IFD001_01105",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_A/A",
        "row": 80,
        "col": 4,
        "region": "A/A",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01106",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Afar",
        "row": 80,
        "col": 5,
        "region": "Afar",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01107",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Amhara",
        "row": 80,
        "col": 6,
        "region": "Amhara",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01108",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_B/G",
        "row": 80,
        "col": 7,
        "region": "B/G",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01109",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_CERS",
        "row": 80,
        "col": 8,
        "region": "CERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01110",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_D/D",
        "row": 80,
        "col": 9,
        "region": "D/D",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01111",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Gambella",
        "row": 80,
        "col": 10,
        "region": "Gambella",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01112",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Harari",
        "row": 80,
        "col": 11,
        "region": "Harari",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01113",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Oromia",
        "row": 80,
        "col": 12,
        "region": "Oromia",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01114",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_SERS",
        "row": 80,
        "col": 13,
        "region": "SERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01115",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Sidama",
        "row": 80,
        "col": 14,
        "region": "Sidama",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01116",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Somali",
        "row": 80,
        "col": 15,
        "region": "Somali",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01117",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_SWERS",
        "row": 80,
        "col": 16,
        "region": "SWERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01118",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Tigray",
        "row": 80,
        "col": 17,
        "region": "Tigray",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01119",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Not Specified",
        "row": 80,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01120",
        "desc": "Total Deposit Accounts_Wadiah Savings Accounts_Total",
        "row": 80,
        "col": 19,
        "region": "Total",
        "section": "Total Deposit Accounts",
        "isTotal": true
    },
    {
        "code": "IFD001_01121",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_A/A",
        "row": 81,
        "col": 4,
        "region": "A/A",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01122",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Afar",
        "row": 81,
        "col": 5,
        "region": "Afar",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01123",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Amhara",
        "row": 81,
        "col": 6,
        "region": "Amhara",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01124",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_B/G",
        "row": 81,
        "col": 7,
        "region": "B/G",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01125",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_CERS",
        "row": 81,
        "col": 8,
        "region": "CERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01126",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_D/D",
        "row": 81,
        "col": 9,
        "region": "D/D",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01127",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Gambella",
        "row": 81,
        "col": 10,
        "region": "Gambella",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01128",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Harari",
        "row": 81,
        "col": 11,
        "region": "Harari",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01129",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Oromia",
        "row": 81,
        "col": 12,
        "region": "Oromia",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01130",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_SERS",
        "row": 81,
        "col": 13,
        "region": "SERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01131",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Sidama",
        "row": 81,
        "col": 14,
        "region": "Sidama",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01132",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Somali",
        "row": 81,
        "col": 15,
        "region": "Somali",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01133",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_SWERS",
        "row": 81,
        "col": 16,
        "region": "SWERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01134",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Tigray",
        "row": 81,
        "col": 17,
        "region": "Tigray",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01135",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Not Specified",
        "row": 81,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01136",
        "desc": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts_Total",
        "row": 81,
        "col": 19,
        "region": "Total",
        "section": "Total Deposit Accounts",
        "isTotal": true
    },
    {
        "code": "IFD001_01137",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_A/A",
        "row": 82,
        "col": 4,
        "region": "A/A",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01138",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Afar",
        "row": 82,
        "col": 5,
        "region": "Afar",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01139",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Amhara",
        "row": 82,
        "col": 6,
        "region": "Amhara",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01140",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_B/G",
        "row": 82,
        "col": 7,
        "region": "B/G",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01141",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_CERS",
        "row": 82,
        "col": 8,
        "region": "CERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01142",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_D/D",
        "row": 82,
        "col": 9,
        "region": "D/D",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01143",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Gambella",
        "row": 82,
        "col": 10,
        "region": "Gambella",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01144",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Harari",
        "row": 82,
        "col": 11,
        "region": "Harari",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01145",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Oromia",
        "row": 82,
        "col": 12,
        "region": "Oromia",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01146",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_SERS",
        "row": 82,
        "col": 13,
        "region": "SERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01147",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Sidama",
        "row": 82,
        "col": 14,
        "region": "Sidama",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01148",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Somali",
        "row": 82,
        "col": 15,
        "region": "Somali",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01149",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_SWERS",
        "row": 82,
        "col": 16,
        "region": "SWERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01150",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Tigray",
        "row": 82,
        "col": 17,
        "region": "Tigray",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01151",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Not Specified",
        "row": 82,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01152",
        "desc": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts_Total",
        "row": 82,
        "col": 19,
        "region": "Total",
        "section": "Total Deposit Accounts",
        "isTotal": true
    },
    {
        "code": "IFD001_01153",
        "desc": "Total Deposit Accounts_Total_A/A",
        "row": 83,
        "col": 4,
        "region": "A/A",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01154",
        "desc": "Total Deposit Accounts_Total_Afar",
        "row": 83,
        "col": 5,
        "region": "Afar",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01155",
        "desc": "Total Deposit Accounts_Total_Amhara",
        "row": 83,
        "col": 6,
        "region": "Amhara",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01156",
        "desc": "Total Deposit Accounts_Total_B/G",
        "row": 83,
        "col": 7,
        "region": "B/G",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01157",
        "desc": "Total Deposit Accounts_Total_CERS",
        "row": 83,
        "col": 8,
        "region": "CERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01158",
        "desc": "Total Deposit Accounts_Total_D/D",
        "row": 83,
        "col": 9,
        "region": "D/D",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01159",
        "desc": "Total Deposit Accounts_Total_Gambella",
        "row": 83,
        "col": 10,
        "region": "Gambella",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01160",
        "desc": "Total Deposit Accounts_Total_Harari",
        "row": 83,
        "col": 11,
        "region": "Harari",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01161",
        "desc": "Total Deposit Accounts_Total_Oromia",
        "row": 83,
        "col": 12,
        "region": "Oromia",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01162",
        "desc": "Total Deposit Accounts_Total_SERS",
        "row": 83,
        "col": 13,
        "region": "SERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01163",
        "desc": "Total Deposit Accounts_Total_Sidama",
        "row": 83,
        "col": 14,
        "region": "Sidama",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01164",
        "desc": "Total Deposit Accounts_Total_Somali",
        "row": 83,
        "col": 15,
        "region": "Somali",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01165",
        "desc": "Total Deposit Accounts_Total_SWERS",
        "row": 83,
        "col": 16,
        "region": "SWERS",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01166",
        "desc": "Total Deposit Accounts_Total_Tigray",
        "row": 83,
        "col": 17,
        "region": "Tigray",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01167",
        "desc": "Total Deposit Accounts_Total_Not Specified",
        "row": 83,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Deposit Accounts",
        "isTotal": false
    },
    {
        "code": "IFD001_01168",
        "desc": "Total Deposit Accounts_Total_Total",
        "row": 83,
        "col": 19,
        "region": "Total",
        "section": "Total Deposit Accounts",
        "isTotal": true
    },
    {
        "code": "IFD001_01169",
        "desc": "Unique Depositors_Wadiah Savings Accounts_A/A",
        "row": 85,
        "col": 4,
        "region": "A/A",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01170",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Afar",
        "row": 85,
        "col": 5,
        "region": "Afar",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01171",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Amhara",
        "row": 85,
        "col": 6,
        "region": "Amhara",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01172",
        "desc": "Unique Depositors_Wadiah Savings Accounts_B/G",
        "row": 85,
        "col": 7,
        "region": "B/G",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01173",
        "desc": "Unique Depositors_Wadiah Savings Accounts_CERS",
        "row": 85,
        "col": 8,
        "region": "CERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01174",
        "desc": "Unique Depositors_Wadiah Savings Accounts_D/D",
        "row": 85,
        "col": 9,
        "region": "D/D",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01175",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Gambella",
        "row": 85,
        "col": 10,
        "region": "Gambella",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01176",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Harari",
        "row": 85,
        "col": 11,
        "region": "Harari",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01177",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Oromia",
        "row": 85,
        "col": 12,
        "region": "Oromia",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01178",
        "desc": "Unique Depositors_Wadiah Savings Accounts_SERS",
        "row": 85,
        "col": 13,
        "region": "SERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01179",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Sidama",
        "row": 85,
        "col": 14,
        "region": "Sidama",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01180",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Somali",
        "row": 85,
        "col": 15,
        "region": "Somali",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01181",
        "desc": "Unique Depositors_Wadiah Savings Accounts_SWERS",
        "row": 85,
        "col": 16,
        "region": "SWERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01182",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Tigray",
        "row": 85,
        "col": 17,
        "region": "Tigray",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01183",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Not Specified",
        "row": 85,
        "col": 18,
        "region": "Not Specified",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01184",
        "desc": "Unique Depositors_Wadiah Savings Accounts_Total",
        "row": 85,
        "col": 19,
        "region": "Total",
        "section": "Unique Depositors",
        "isTotal": true
    },
    {
        "code": "IFD001_01185",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_A/A",
        "row": 86,
        "col": 4,
        "region": "A/A",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01186",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Afar",
        "row": 86,
        "col": 5,
        "region": "Afar",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01187",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Amhara",
        "row": 86,
        "col": 6,
        "region": "Amhara",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01188",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_B/G",
        "row": 86,
        "col": 7,
        "region": "B/G",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01189",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_CERS",
        "row": 86,
        "col": 8,
        "region": "CERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01190",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_D/D",
        "row": 86,
        "col": 9,
        "region": "D/D",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01191",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Gambella",
        "row": 86,
        "col": 10,
        "region": "Gambella",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01192",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Harari",
        "row": 86,
        "col": 11,
        "region": "Harari",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01193",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Oromia",
        "row": 86,
        "col": 12,
        "region": "Oromia",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01194",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_SERS",
        "row": 86,
        "col": 13,
        "region": "SERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01195",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Sidama",
        "row": 86,
        "col": 14,
        "region": "Sidama",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01196",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Somali",
        "row": 86,
        "col": 15,
        "region": "Somali",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01197",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_SWERS",
        "row": 86,
        "col": 16,
        "region": "SWERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01198",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Tigray",
        "row": 86,
        "col": 17,
        "region": "Tigray",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01199",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Not Specified",
        "row": 86,
        "col": 18,
        "region": "Not Specified",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01200",
        "desc": "Unique Depositors_Amanah/Qard Demand/Current Accounts_Total",
        "row": 86,
        "col": 19,
        "region": "Total",
        "section": "Unique Depositors",
        "isTotal": true
    },
    {
        "code": "IFD001_01201",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_A/A",
        "row": 87,
        "col": 4,
        "region": "A/A",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01202",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Afar",
        "row": 87,
        "col": 5,
        "region": "Afar",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01203",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Amhara",
        "row": 87,
        "col": 6,
        "region": "Amhara",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01204",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_B/G",
        "row": 87,
        "col": 7,
        "region": "B/G",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01205",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_CERS",
        "row": 87,
        "col": 8,
        "region": "CERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01206",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_D/D",
        "row": 87,
        "col": 9,
        "region": "D/D",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01207",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Gambella",
        "row": 87,
        "col": 10,
        "region": "Gambella",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01208",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Harari",
        "row": 87,
        "col": 11,
        "region": "Harari",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01209",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Oromia",
        "row": 87,
        "col": 12,
        "region": "Oromia",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01210",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_SERS",
        "row": 87,
        "col": 13,
        "region": "SERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01211",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Sidama",
        "row": 87,
        "col": 14,
        "region": "Sidama",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01212",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Somali",
        "row": 87,
        "col": 15,
        "region": "Somali",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01213",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_SWERS",
        "row": 87,
        "col": 16,
        "region": "SWERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01214",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Tigray",
        "row": 87,
        "col": 17,
        "region": "Tigray",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01215",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Not Specified",
        "row": 87,
        "col": 18,
        "region": "Not Specified",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01216",
        "desc": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts_Total",
        "row": 87,
        "col": 19,
        "region": "Total",
        "section": "Unique Depositors",
        "isTotal": true
    },
    {
        "code": "IFD001_01217",
        "desc": "Unique Depositors_Total_A/A",
        "row": 88,
        "col": 4,
        "region": "A/A",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01218",
        "desc": "Unique Depositors_Total_Afar",
        "row": 88,
        "col": 5,
        "region": "Afar",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01219",
        "desc": "Unique Depositors_Total_Amhara",
        "row": 88,
        "col": 6,
        "region": "Amhara",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01220",
        "desc": "Unique Depositors_Total_B/G",
        "row": 88,
        "col": 7,
        "region": "B/G",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01221",
        "desc": "Unique Depositors_Total_CERS",
        "row": 88,
        "col": 8,
        "region": "CERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01222",
        "desc": "Unique Depositors_Total_D/D",
        "row": 88,
        "col": 9,
        "region": "D/D",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01223",
        "desc": "Unique Depositors_Total_Gambella",
        "row": 88,
        "col": 10,
        "region": "Gambella",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01224",
        "desc": "Unique Depositors_Total_Harari",
        "row": 88,
        "col": 11,
        "region": "Harari",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01225",
        "desc": "Unique Depositors_Total_Oromia",
        "row": 88,
        "col": 12,
        "region": "Oromia",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01226",
        "desc": "Unique Depositors_Total_SERS",
        "row": 88,
        "col": 13,
        "region": "SERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01227",
        "desc": "Unique Depositors_Total_Sidama",
        "row": 88,
        "col": 14,
        "region": "Sidama",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01228",
        "desc": "Unique Depositors_Total_Somali",
        "row": 88,
        "col": 15,
        "region": "Somali",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01229",
        "desc": "Unique Depositors_Total_SWERS",
        "row": 88,
        "col": 16,
        "region": "SWERS",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01230",
        "desc": "Unique Depositors_Total_Tigray",
        "row": 88,
        "col": 17,
        "region": "Tigray",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01231",
        "desc": "Unique Depositors_Total_Not Specified",
        "row": 88,
        "col": 18,
        "region": "Not Specified",
        "section": "Unique Depositors",
        "isTotal": false
    },
    {
        "code": "IFD001_01232",
        "desc": "Unique Depositors_Total_Total",
        "row": 88,
        "col": 19,
        "region": "Total",
        "section": "Unique Depositors",
        "isTotal": true
    },
    {
        "code": "IFD001_01233",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_A/A",
        "row": 92,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01234",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Afar",
        "row": 92,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01235",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Amhara",
        "row": 92,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01236",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_B/G",
        "row": 92,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01237",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_CERS",
        "row": 92,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01238",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_D/D",
        "row": 92,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01239",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Gambella",
        "row": 92,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01240",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Harari",
        "row": 92,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01241",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Oromia",
        "row": 92,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01242",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_SERS",
        "row": 92,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01243",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Sidama",
        "row": 92,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01244",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Somali",
        "row": 92,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01245",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_SWERS",
        "row": 92,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01246",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Tigray",
        "row": 92,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01247",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Not Specified",
        "row": 92,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01248",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Male_Total",
        "row": 92,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01249",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_A/A",
        "row": 91,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01250",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Afar",
        "row": 91,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01251",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Amhara",
        "row": 91,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01252",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_B/G",
        "row": 91,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01253",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_CERS",
        "row": 91,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01254",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_D/D",
        "row": 91,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01255",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Gambella",
        "row": 91,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01256",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Harari",
        "row": 91,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01257",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Oromia",
        "row": 91,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01258",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_SERS",
        "row": 91,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01259",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Sidama",
        "row": 91,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01260",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Somali",
        "row": 91,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01261",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_SWERS",
        "row": 91,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01262",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Tigray",
        "row": 91,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01263",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Not Specified",
        "row": 91,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01264",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Female_Total",
        "row": 91,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01265",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_A/A",
        "row": 94,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01266",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Afar",
        "row": 94,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01267",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Amhara",
        "row": 94,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01268",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_B/G",
        "row": 94,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01269",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_CERS",
        "row": 94,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01270",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_D/D",
        "row": 94,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01271",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Gambella",
        "row": 94,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01272",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Harari",
        "row": 94,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01273",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Oromia",
        "row": 94,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01274",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_SERS",
        "row": 94,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01275",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Sidama",
        "row": 94,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01276",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Somali",
        "row": 94,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01277",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_SWERS",
        "row": 94,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01278",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Tigray",
        "row": 94,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01279",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Not Specified",
        "row": 94,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01280",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Not Specified_Total",
        "row": 94,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01281",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_A/A",
        "row": 90,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01282",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Afar",
        "row": 90,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01283",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Amhara",
        "row": 90,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01284",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_B/G",
        "row": 90,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01285",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_CERS",
        "row": 90,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01286",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_D/D",
        "row": 90,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01287",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Gambella",
        "row": 90,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01288",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Harari",
        "row": 90,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01289",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Oromia",
        "row": 90,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01290",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_SERS",
        "row": 90,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01291",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Sidama",
        "row": 90,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01292",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Somali",
        "row": 90,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01293",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_SWERS",
        "row": 90,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01294",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Tigray",
        "row": 90,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01295",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Not Specified",
        "row": 90,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01296",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise_Total",
        "row": 90,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01297",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_A/A",
        "row": 93,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01298",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Afar",
        "row": 93,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01299",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Amhara",
        "row": 93,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01300",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_B/G",
        "row": 93,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01301",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_CERS",
        "row": 93,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01302",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_D/D",
        "row": 93,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01303",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Gambella",
        "row": 93,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01304",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Harari",
        "row": 93,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01305",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Oromia",
        "row": 93,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01306",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_SERS",
        "row": 93,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01307",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Sidama",
        "row": 93,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01308",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Somali",
        "row": 93,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01309",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_SWERS",
        "row": 93,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01310",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Tigray",
        "row": 93,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01311",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Not Specified",
        "row": 93,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01312",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Non Business entity_Total",
        "row": 93,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01313",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_A/A",
        "row": 95,
        "col": 4,
        "region": "A/A",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01314",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Afar",
        "row": 95,
        "col": 5,
        "region": "Afar",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01315",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Amhara",
        "row": 95,
        "col": 6,
        "region": "Amhara",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01316",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_B/G",
        "row": 95,
        "col": 7,
        "region": "B/G",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01317",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_CERS",
        "row": 95,
        "col": 8,
        "region": "CERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01318",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_D/D",
        "row": 95,
        "col": 9,
        "region": "D/D",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01319",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Gambella",
        "row": 95,
        "col": 10,
        "region": "Gambella",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01320",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Harari",
        "row": 95,
        "col": 11,
        "region": "Harari",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01321",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Oromia",
        "row": 95,
        "col": 12,
        "region": "Oromia",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01322",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_SERS",
        "row": 95,
        "col": 13,
        "region": "SERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01323",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Sidama",
        "row": 95,
        "col": 14,
        "region": "Sidama",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01324",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Somali",
        "row": 95,
        "col": 15,
        "region": "Somali",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01325",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_SWERS",
        "row": 95,
        "col": 16,
        "region": "SWERS",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01326",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Tigray",
        "row": 95,
        "col": 17,
        "region": "Tigray",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01327",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Not Specified",
        "row": 95,
        "col": 18,
        "region": "Not Specified",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01328",
        "desc": "Wadiah Savings Accounts Outstanding Balance_Total_Total",
        "row": 95,
        "col": 19,
        "region": "Total",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01329",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_A/A",
        "row": 99,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01330",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Afar",
        "row": 99,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01331",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Amhara",
        "row": 99,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01332",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_B/G",
        "row": 99,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01333",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_CERS",
        "row": 99,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01334",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_D/D",
        "row": 99,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01335",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Gambella",
        "row": 99,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01336",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Harari",
        "row": 99,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01337",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Oromia",
        "row": 99,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01338",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_SERS",
        "row": 99,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01339",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Sidama",
        "row": 99,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01340",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Somali",
        "row": 99,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01341",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_SWERS",
        "row": 99,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01342",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Tigray",
        "row": 99,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01343",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Not Specified",
        "row": 99,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01344",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male_Total",
        "row": 99,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01345",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_A/A",
        "row": 98,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01346",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Afar",
        "row": 98,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01347",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Amhara",
        "row": 98,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01348",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_B/G",
        "row": 98,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01349",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_CERS",
        "row": 98,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01350",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_D/D",
        "row": 98,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01351",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Gambella",
        "row": 98,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01352",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Harari",
        "row": 98,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01353",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Oromia",
        "row": 98,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01354",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_SERS",
        "row": 98,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01355",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Sidama",
        "row": 98,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01356",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Somali",
        "row": 98,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01357",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_SWERS",
        "row": 98,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01358",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Tigray",
        "row": 98,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01359",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Not Specified",
        "row": 98,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01360",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female_Total",
        "row": 98,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01361",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_A/A",
        "row": 101,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01362",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Afar",
        "row": 101,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01363",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Amhara",
        "row": 101,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01364",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_B/G",
        "row": 101,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01365",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_CERS",
        "row": 101,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01366",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_D/D",
        "row": 101,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01367",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Gambella",
        "row": 101,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01368",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Harari",
        "row": 101,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01369",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Oromia",
        "row": 101,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01370",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_SERS",
        "row": 101,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01371",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Sidama",
        "row": 101,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01372",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Somali",
        "row": 101,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01373",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_SWERS",
        "row": 101,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01374",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Tigray",
        "row": 101,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01375",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Not Specified",
        "row": 101,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01376",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified_Total",
        "row": 101,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01377",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_A/A",
        "row": 97,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01378",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Afar",
        "row": 97,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01379",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Amhara",
        "row": 97,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01380",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_B/G",
        "row": 97,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01381",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_CERS",
        "row": 97,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01382",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_D/D",
        "row": 97,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01383",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Gambella",
        "row": 97,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01384",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Harari",
        "row": 97,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01385",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Oromia",
        "row": 97,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01386",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_SERS",
        "row": 97,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01387",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Sidama",
        "row": 97,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01388",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Somali",
        "row": 97,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01389",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_SWERS",
        "row": 97,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01390",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Tigray",
        "row": 97,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01391",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Not Specified",
        "row": 97,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01392",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise_Total",
        "row": 97,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01393",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_A/A",
        "row": 100,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01394",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Afar",
        "row": 100,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01395",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Amhara",
        "row": 100,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01396",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_B/G",
        "row": 100,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01397",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_CERS",
        "row": 100,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01398",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_D/D",
        "row": 100,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01399",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Gambella",
        "row": 100,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01400",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Harari",
        "row": 100,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01401",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Oromia",
        "row": 100,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01402",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_SERS",
        "row": 100,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01403",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Sidama",
        "row": 100,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01404",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Somali",
        "row": 100,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01405",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_SWERS",
        "row": 100,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01406",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Tigray",
        "row": 100,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01407",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Not Specified",
        "row": 100,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01408",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity_Total",
        "row": 100,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01409",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_A/A",
        "row": 102,
        "col": 4,
        "region": "A/A",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01410",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Afar",
        "row": 102,
        "col": 5,
        "region": "Afar",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01411",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Amhara",
        "row": 102,
        "col": 6,
        "region": "Amhara",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01412",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_B/G",
        "row": 102,
        "col": 7,
        "region": "B/G",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01413",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_CERS",
        "row": 102,
        "col": 8,
        "region": "CERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01414",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_D/D",
        "row": 102,
        "col": 9,
        "region": "D/D",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01415",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Gambella",
        "row": 102,
        "col": 10,
        "region": "Gambella",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01416",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Harari",
        "row": 102,
        "col": 11,
        "region": "Harari",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01417",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Oromia",
        "row": 102,
        "col": 12,
        "region": "Oromia",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01418",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_SERS",
        "row": 102,
        "col": 13,
        "region": "SERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01419",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Sidama",
        "row": 102,
        "col": 14,
        "region": "Sidama",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01420",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Somali",
        "row": 102,
        "col": 15,
        "region": "Somali",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01421",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_SWERS",
        "row": 102,
        "col": 16,
        "region": "SWERS",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01422",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Tigray",
        "row": 102,
        "col": 17,
        "region": "Tigray",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01423",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Not Specified",
        "row": 102,
        "col": 18,
        "region": "Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01424",
        "desc": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total_Total",
        "row": 102,
        "col": 19,
        "region": "Total",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01425",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_A/A",
        "row": 106,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01426",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Afar",
        "row": 106,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01427",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Amhara",
        "row": 106,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01428",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_B/G",
        "row": 106,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01429",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_CERS",
        "row": 106,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01430",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_D/D",
        "row": 106,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01431",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Gambella",
        "row": 106,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01432",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Harari",
        "row": 106,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01433",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Oromia",
        "row": 106,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01434",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_SERS",
        "row": 106,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01435",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Sidama",
        "row": 106,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01436",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Somali",
        "row": 106,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01437",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_SWERS",
        "row": 106,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01438",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Tigray",
        "row": 106,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01439",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Not Specified",
        "row": 106,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01440",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male_Total",
        "row": 106,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01441",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_A/A",
        "row": 105,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01442",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Afar",
        "row": 105,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01443",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Amhara",
        "row": 105,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01444",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_B/G",
        "row": 105,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01445",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_CERS",
        "row": 105,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01446",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_D/D",
        "row": 105,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01447",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Gambella",
        "row": 105,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01448",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Harari",
        "row": 105,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01449",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Oromia",
        "row": 105,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01450",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_SERS",
        "row": 105,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01451",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Sidama",
        "row": 105,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01452",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Somali",
        "row": 105,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01453",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_SWERS",
        "row": 105,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01454",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Tigray",
        "row": 105,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01455",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Not Specified",
        "row": 105,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01456",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female_Total",
        "row": 105,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01457",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_A/A",
        "row": 0,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01458",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Afar",
        "row": 0,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01459",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Amhara",
        "row": 0,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01460",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_B/G",
        "row": 0,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01461",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_CERS",
        "row": 0,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01462",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_D/D",
        "row": 0,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01463",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Gambella",
        "row": 0,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01464",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Harari",
        "row": 0,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01465",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Oromia",
        "row": 0,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01466",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_SERS",
        "row": 0,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01467",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Sidama",
        "row": 0,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01468",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Somali",
        "row": 0,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01469",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_SWERS",
        "row": 0,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01470",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Tigray",
        "row": 0,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01471",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Not Specified",
        "row": 0,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01472",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified_Total",
        "row": 0,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01473",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_A/A",
        "row": 104,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01474",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Afar",
        "row": 104,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01475",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Amhara",
        "row": 104,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01476",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_B/G",
        "row": 104,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01477",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_CERS",
        "row": 104,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01478",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_D/D",
        "row": 104,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01479",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Gambella",
        "row": 104,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01480",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Harari",
        "row": 104,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01481",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Oromia",
        "row": 104,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01482",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_SERS",
        "row": 104,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01483",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Sidama",
        "row": 104,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01484",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Somali",
        "row": 104,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01485",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_SWERS",
        "row": 104,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01486",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Tigray",
        "row": 104,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01487",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Not Specified",
        "row": 104,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01488",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise_Total",
        "row": 104,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01489",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_A/A",
        "row": 0,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01490",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Afar",
        "row": 0,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01491",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Amhara",
        "row": 0,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01492",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_B/G",
        "row": 0,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01493",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_CERS",
        "row": 0,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01494",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_D/D",
        "row": 0,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01495",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Gambella",
        "row": 0,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01496",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Harari",
        "row": 0,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01497",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Oromia",
        "row": 0,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01498",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_SERS",
        "row": 0,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01499",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Sidama",
        "row": 0,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01500",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Somali",
        "row": 0,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01501",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_SWERS",
        "row": 0,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01502",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Tigray",
        "row": 0,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01503",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Not Specified",
        "row": 0,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01504",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity_Total",
        "row": 0,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01505",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_A/A",
        "row": 107,
        "col": 4,
        "region": "A/A",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01506",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Afar",
        "row": 107,
        "col": 5,
        "region": "Afar",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01507",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Amhara",
        "row": 107,
        "col": 6,
        "region": "Amhara",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01508",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_B/G",
        "row": 107,
        "col": 7,
        "region": "B/G",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01509",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_CERS",
        "row": 107,
        "col": 8,
        "region": "CERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01510",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_D/D",
        "row": 107,
        "col": 9,
        "region": "D/D",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01511",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Gambella",
        "row": 107,
        "col": 10,
        "region": "Gambella",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01512",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Harari",
        "row": 107,
        "col": 11,
        "region": "Harari",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01513",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Oromia",
        "row": 107,
        "col": 12,
        "region": "Oromia",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01514",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_SERS",
        "row": 107,
        "col": 13,
        "region": "SERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01515",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Sidama",
        "row": 107,
        "col": 14,
        "region": "Sidama",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01516",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Somali",
        "row": 107,
        "col": 15,
        "region": "Somali",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01517",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_SWERS",
        "row": 107,
        "col": 16,
        "region": "SWERS",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01518",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Tigray",
        "row": 107,
        "col": 17,
        "region": "Tigray",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01519",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Not Specified",
        "row": 107,
        "col": 18,
        "region": "Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01520",
        "desc": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total_Total",
        "row": 107,
        "col": 19,
        "region": "Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01521",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_A/A",
        "row": 109,
        "col": 4,
        "region": "A/A",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01522",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Afar",
        "row": 109,
        "col": 5,
        "region": "Afar",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01523",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Amhara",
        "row": 109,
        "col": 6,
        "region": "Amhara",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01524",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_B/G",
        "row": 109,
        "col": 7,
        "region": "B/G",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01525",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_CERS",
        "row": 109,
        "col": 8,
        "region": "CERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01526",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_D/D",
        "row": 109,
        "col": 9,
        "region": "D/D",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01527",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Gambella",
        "row": 109,
        "col": 10,
        "region": "Gambella",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01528",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Harari",
        "row": 109,
        "col": 11,
        "region": "Harari",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01529",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Oromia",
        "row": 109,
        "col": 12,
        "region": "Oromia",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01530",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_SERS",
        "row": 109,
        "col": 13,
        "region": "SERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01531",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Sidama",
        "row": 109,
        "col": 14,
        "region": "Sidama",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01532",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Somali",
        "row": 109,
        "col": 15,
        "region": "Somali",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01533",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_SWERS",
        "row": 109,
        "col": 16,
        "region": "SWERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01534",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Tigray",
        "row": 109,
        "col": 17,
        "region": "Tigray",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01535",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Not Specified",
        "row": 109,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01536",
        "desc": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance_Total",
        "row": 109,
        "col": 19,
        "region": "Total",
        "section": "Total Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01537",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_A/A",
        "row": 110,
        "col": 4,
        "region": "A/A",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01538",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Afar",
        "row": 110,
        "col": 5,
        "region": "Afar",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01539",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Amhara",
        "row": 110,
        "col": 6,
        "region": "Amhara",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01540",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_B/G",
        "row": 110,
        "col": 7,
        "region": "B/G",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01541",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_CERS",
        "row": 110,
        "col": 8,
        "region": "CERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01542",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_D/D",
        "row": 110,
        "col": 9,
        "region": "D/D",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01543",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Gambella",
        "row": 110,
        "col": 10,
        "region": "Gambella",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01544",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Harari",
        "row": 110,
        "col": 11,
        "region": "Harari",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01545",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Oromia",
        "row": 110,
        "col": 12,
        "region": "Oromia",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01546",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_SERS",
        "row": 110,
        "col": 13,
        "region": "SERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01547",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Sidama",
        "row": 110,
        "col": 14,
        "region": "Sidama",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01548",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Somali",
        "row": 110,
        "col": 15,
        "region": "Somali",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01549",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_SWERS",
        "row": 110,
        "col": 16,
        "region": "SWERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01550",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Tigray",
        "row": 110,
        "col": 17,
        "region": "Tigray",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01551",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified",
        "row": 110,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01552",
        "desc": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance_Total",
        "row": 110,
        "col": 19,
        "region": "Total",
        "section": "Total Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01553",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_A/A",
        "row": 111,
        "col": 4,
        "region": "A/A",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01554",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Afar",
        "row": 111,
        "col": 5,
        "region": "Afar",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01555",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Amhara",
        "row": 111,
        "col": 6,
        "region": "Amhara",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01556",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_B/G",
        "row": 111,
        "col": 7,
        "region": "B/G",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01557",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_CERS",
        "row": 111,
        "col": 8,
        "region": "CERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01558",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_D/D",
        "row": 111,
        "col": 9,
        "region": "D/D",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01559",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Gambella",
        "row": 111,
        "col": 10,
        "region": "Gambella",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01560",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Harari",
        "row": 111,
        "col": 11,
        "region": "Harari",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01561",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Oromia",
        "row": 111,
        "col": 12,
        "region": "Oromia",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01562",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_SERS",
        "row": 111,
        "col": 13,
        "region": "SERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01563",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Sidama",
        "row": 111,
        "col": 14,
        "region": "Sidama",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01564",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Somali",
        "row": 111,
        "col": 15,
        "region": "Somali",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01565",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_SWERS",
        "row": 111,
        "col": 16,
        "region": "SWERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01566",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Tigray",
        "row": 111,
        "col": 17,
        "region": "Tigray",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01567",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified",
        "row": 111,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01568",
        "desc": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total",
        "row": 111,
        "col": 19,
        "region": "Total",
        "section": "Total Outstanding Balance",
        "isTotal": true
    },
    {
        "code": "IFD001_01569",
        "desc": "Total Outstanding Balance_Total_A/A",
        "row": 112,
        "col": 4,
        "region": "A/A",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01570",
        "desc": "Total Outstanding Balance_Total_Afar",
        "row": 112,
        "col": 5,
        "region": "Afar",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01571",
        "desc": "Total Outstanding Balance_Total_Amhara",
        "row": 112,
        "col": 6,
        "region": "Amhara",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01572",
        "desc": "Total Outstanding Balance_Total_B/G",
        "row": 112,
        "col": 7,
        "region": "B/G",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01573",
        "desc": "Total Outstanding Balance_Total_CERS",
        "row": 112,
        "col": 8,
        "region": "CERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01574",
        "desc": "Total Outstanding Balance_Total_D/D",
        "row": 112,
        "col": 9,
        "region": "D/D",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01575",
        "desc": "Total Outstanding Balance_Total_Gambella",
        "row": 112,
        "col": 10,
        "region": "Gambella",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01576",
        "desc": "Total Outstanding Balance_Total_Harari",
        "row": 112,
        "col": 11,
        "region": "Harari",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01577",
        "desc": "Total Outstanding Balance_Total_Oromia",
        "row": 112,
        "col": 12,
        "region": "Oromia",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01578",
        "desc": "Total Outstanding Balance_Total_SERS",
        "row": 112,
        "col": 13,
        "region": "SERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01579",
        "desc": "Total Outstanding Balance_Total_Sidama",
        "row": 112,
        "col": 14,
        "region": "Sidama",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01580",
        "desc": "Total Outstanding Balance_Total_Somali",
        "row": 112,
        "col": 15,
        "region": "Somali",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01581",
        "desc": "Total Outstanding Balance_Total_SWERS",
        "row": 112,
        "col": 16,
        "region": "SWERS",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01582",
        "desc": "Total Outstanding Balance_Total_Tigray",
        "row": 112,
        "col": 17,
        "region": "Tigray",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01583",
        "desc": "Total Outstanding Balance_Total_Not Specified",
        "row": 112,
        "col": 18,
        "region": "Not Specified",
        "section": "Total Outstanding Balance",
        "isTotal": false
    },
    {
        "code": "IFD001_01584",
        "desc": "Total Outstanding Balance_Total_Total",
        "row": 112,
        "col": 19,
        "region": "Total",
        "section": "Total Outstanding Balance",
        "isTotal": true
    }
];

export const IFD001_ROW_CODE_MAPPING = [
    {
        "rowNumber": 9,
        "prefix": "Wadiah Savings_Total_Male",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00001",
            "IFD001_00002",
            "IFD001_00003",
            "IFD001_00004",
            "IFD001_00005",
            "IFD001_00006",
            "IFD001_00007",
            "IFD001_00008",
            "IFD001_00009",
            "IFD001_00010",
            "IFD001_00011",
            "IFD001_00012",
            "IFD001_00013",
            "IFD001_00014",
            "IFD001_00015",
            "IFD001_00016"
        ]
    },
    {
        "rowNumber": 8,
        "prefix": "Wadiah Savings_Total_Female",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00017",
            "IFD001_00018",
            "IFD001_00019",
            "IFD001_00020",
            "IFD001_00021",
            "IFD001_00022",
            "IFD001_00023",
            "IFD001_00024",
            "IFD001_00025",
            "IFD001_00026",
            "IFD001_00027",
            "IFD001_00028",
            "IFD001_00029",
            "IFD001_00030",
            "IFD001_00031",
            "IFD001_00032"
        ]
    },
    {
        "rowNumber": 11,
        "prefix": "Wadiah Savings_Total_Not Specified",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00033",
            "IFD001_00034",
            "IFD001_00035",
            "IFD001_00036",
            "IFD001_00037",
            "IFD001_00038",
            "IFD001_00039",
            "IFD001_00040",
            "IFD001_00041",
            "IFD001_00042",
            "IFD001_00043",
            "IFD001_00044",
            "IFD001_00045",
            "IFD001_00046",
            "IFD001_00047",
            "IFD001_00048"
        ]
    },
    {
        "rowNumber": 7,
        "prefix": "Wadiah Savings_Total_Business/Enterprise",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00049",
            "IFD001_00050",
            "IFD001_00051",
            "IFD001_00052",
            "IFD001_00053",
            "IFD001_00054",
            "IFD001_00055",
            "IFD001_00056",
            "IFD001_00057",
            "IFD001_00058",
            "IFD001_00059",
            "IFD001_00060",
            "IFD001_00061",
            "IFD001_00062",
            "IFD001_00063",
            "IFD001_00064"
        ]
    },
    {
        "rowNumber": 10,
        "prefix": "Wadiah Savings_Total_Non Business entity",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00065",
            "IFD001_00066",
            "IFD001_00067",
            "IFD001_00068",
            "IFD001_00069",
            "IFD001_00070",
            "IFD001_00071",
            "IFD001_00072",
            "IFD001_00073",
            "IFD001_00074",
            "IFD001_00075",
            "IFD001_00076",
            "IFD001_00077",
            "IFD001_00078",
            "IFD001_00079",
            "IFD001_00080"
        ]
    },
    {
        "rowNumber": 12,
        "prefix": "Wadiah Savings Accounts_Total",
        "section": "Wadiah Savings Accounts",
        "codes": [
            "IFD001_00081",
            "IFD001_00082",
            "IFD001_00083",
            "IFD001_00084",
            "IFD001_00085",
            "IFD001_00086",
            "IFD001_00087",
            "IFD001_00088",
            "IFD001_00089",
            "IFD001_00090",
            "IFD001_00091",
            "IFD001_00092",
            "IFD001_00093",
            "IFD001_00094",
            "IFD001_00095",
            "IFD001_00096"
        ]
    },
    {
        "rowNumber": 15,
        "prefix": "Wadiah Savings_Active_Male",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00097",
            "IFD001_00098",
            "IFD001_00099",
            "IFD001_00100",
            "IFD001_00101",
            "IFD001_00102",
            "IFD001_00103",
            "IFD001_00104",
            "IFD001_00105",
            "IFD001_00106",
            "IFD001_00107",
            "IFD001_00108",
            "IFD001_00109",
            "IFD001_00110",
            "IFD001_00111",
            "IFD001_00112"
        ]
    },
    {
        "rowNumber": 14,
        "prefix": "Wadiah Savings_Active_Female",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00113",
            "IFD001_00114",
            "IFD001_00115",
            "IFD001_00116",
            "IFD001_00117",
            "IFD001_00118",
            "IFD001_00119",
            "IFD001_00120",
            "IFD001_00121",
            "IFD001_00122",
            "IFD001_00123",
            "IFD001_00124",
            "IFD001_00125",
            "IFD001_00126",
            "IFD001_00127",
            "IFD001_00128"
        ]
    },
    {
        "rowNumber": 17,
        "prefix": "Wadiah Savings_Active_Not Specified",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00129",
            "IFD001_00130",
            "IFD001_00131",
            "IFD001_00132",
            "IFD001_00133",
            "IFD001_00134",
            "IFD001_00135",
            "IFD001_00136",
            "IFD001_00137",
            "IFD001_00138",
            "IFD001_00139",
            "IFD001_00140",
            "IFD001_00141",
            "IFD001_00142",
            "IFD001_00143",
            "IFD001_00144"
        ]
    },
    {
        "rowNumber": 13,
        "prefix": "Wadiah Savings_Active_Business/Enterprise",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00145",
            "IFD001_00146",
            "IFD001_00147",
            "IFD001_00148",
            "IFD001_00149",
            "IFD001_00150",
            "IFD001_00151",
            "IFD001_00152",
            "IFD001_00153",
            "IFD001_00154",
            "IFD001_00155",
            "IFD001_00156",
            "IFD001_00157",
            "IFD001_00158",
            "IFD001_00159",
            "IFD001_00160"
        ]
    },
    {
        "rowNumber": 16,
        "prefix": "Wadiah Savings_Active_Non Business entity",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00161",
            "IFD001_00162",
            "IFD001_00163",
            "IFD001_00164",
            "IFD001_00165",
            "IFD001_00166",
            "IFD001_00167",
            "IFD001_00168",
            "IFD001_00169",
            "IFD001_00170",
            "IFD001_00171",
            "IFD001_00172",
            "IFD001_00173",
            "IFD001_00174",
            "IFD001_00175",
            "IFD001_00176"
        ]
    },
    {
        "rowNumber": 18,
        "prefix": "Wadiah Savings_Active_Total",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00177",
            "IFD001_00178",
            "IFD001_00179",
            "IFD001_00180",
            "IFD001_00181",
            "IFD001_00182",
            "IFD001_00183",
            "IFD001_00184",
            "IFD001_00185",
            "IFD001_00186",
            "IFD001_00187",
            "IFD001_00188",
            "IFD001_00189",
            "IFD001_00190",
            "IFD001_00191",
            "IFD001_00192"
        ]
    },
    {
        "rowNumber": 19,
        "prefix": "Wadiah Savings_Inactive_Total",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00193",
            "IFD001_00194",
            "IFD001_00195",
            "IFD001_00196",
            "IFD001_00197",
            "IFD001_00198",
            "IFD001_00199",
            "IFD001_00200",
            "IFD001_00201",
            "IFD001_00202",
            "IFD001_00203",
            "IFD001_00204",
            "IFD001_00205",
            "IFD001_00206",
            "IFD001_00207",
            "IFD001_00208"
        ]
    },
    {
        "rowNumber": 23,
        "prefix": "Wadiah Savings_Age_<18",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00209",
            "IFD001_00210",
            "IFD001_00211",
            "IFD001_00212",
            "IFD001_00213",
            "IFD001_00214",
            "IFD001_00215",
            "IFD001_00216",
            "IFD001_00217",
            "IFD001_00218",
            "IFD001_00219",
            "IFD001_00220",
            "IFD001_00221",
            "IFD001_00222",
            "IFD001_00223",
            "IFD001_00224"
        ]
    },
    {
        "rowNumber": 21,
        "prefix": "Wadiah Savings_Age_18-35",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00225",
            "IFD001_00226",
            "IFD001_00227",
            "IFD001_00228",
            "IFD001_00229",
            "IFD001_00230",
            "IFD001_00231",
            "IFD001_00232",
            "IFD001_00233",
            "IFD001_00234",
            "IFD001_00235",
            "IFD001_00236",
            "IFD001_00237",
            "IFD001_00238",
            "IFD001_00239",
            "IFD001_00240"
        ]
    },
    {
        "rowNumber": 22,
        "prefix": "Wadiah Savings_Age_36-60",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00241",
            "IFD001_00242",
            "IFD001_00243",
            "IFD001_00244",
            "IFD001_00245",
            "IFD001_00246",
            "IFD001_00247",
            "IFD001_00248",
            "IFD001_00249",
            "IFD001_00250",
            "IFD001_00251",
            "IFD001_00252",
            "IFD001_00253",
            "IFD001_00254",
            "IFD001_00255",
            "IFD001_00256"
        ]
    },
    {
        "rowNumber": 24,
        "prefix": "Wadiah Savings_Age_>60",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00257",
            "IFD001_00258",
            "IFD001_00259",
            "IFD001_00260",
            "IFD001_00261",
            "IFD001_00262",
            "IFD001_00263",
            "IFD001_00264",
            "IFD001_00265",
            "IFD001_00266",
            "IFD001_00267",
            "IFD001_00268",
            "IFD001_00269",
            "IFD001_00270",
            "IFD001_00271",
            "IFD001_00272"
        ]
    },
    {
        "rowNumber": 25,
        "prefix": "Wadiah Savings_Age_Not Specified",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00273",
            "IFD001_00274",
            "IFD001_00275",
            "IFD001_00276",
            "IFD001_00277",
            "IFD001_00278",
            "IFD001_00279",
            "IFD001_00280",
            "IFD001_00281",
            "IFD001_00282",
            "IFD001_00283",
            "IFD001_00284",
            "IFD001_00285",
            "IFD001_00286",
            "IFD001_00287",
            "IFD001_00288"
        ]
    },
    {
        "rowNumber": 26,
        "prefix": "Wadiah Savings_Age_Total",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00289",
            "IFD001_00290",
            "IFD001_00291",
            "IFD001_00292",
            "IFD001_00293",
            "IFD001_00294",
            "IFD001_00295",
            "IFD001_00296",
            "IFD001_00297",
            "IFD001_00298",
            "IFD001_00299",
            "IFD001_00300",
            "IFD001_00301",
            "IFD001_00302",
            "IFD001_00303",
            "IFD001_00304"
        ]
    },
    {
        "rowNumber": 28,
        "prefix": "Wadiah Savings_Location_Regional Capital / Chartered City",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00305",
            "IFD001_00306",
            "IFD001_00307",
            "IFD001_00308",
            "IFD001_00309",
            "IFD001_00310",
            "IFD001_00311",
            "IFD001_00312",
            "IFD001_00313",
            "IFD001_00314",
            "IFD001_00315",
            "IFD001_00316",
            "IFD001_00317",
            "IFD001_00318",
            "IFD001_00319",
            "IFD001_00320"
        ]
    },
    {
        "rowNumber": 29,
        "prefix": "Wadiah Savings_Location_Other Urban Centres (Towns)",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00321",
            "IFD001_00322",
            "IFD001_00323",
            "IFD001_00324",
            "IFD001_00325",
            "IFD001_00326",
            "IFD001_00327",
            "IFD001_00328",
            "IFD001_00329",
            "IFD001_00330",
            "IFD001_00331",
            "IFD001_00332",
            "IFD001_00333",
            "IFD001_00334",
            "IFD001_00335",
            "IFD001_00336"
        ]
    },
    {
        "rowNumber": 30,
        "prefix": "Wadiah Savings_Location_Rural Areas and Other Localities",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00337",
            "IFD001_00338",
            "IFD001_00339",
            "IFD001_00340",
            "IFD001_00341",
            "IFD001_00342",
            "IFD001_00343",
            "IFD001_00344",
            "IFD001_00345",
            "IFD001_00346",
            "IFD001_00347",
            "IFD001_00348",
            "IFD001_00349",
            "IFD001_00350",
            "IFD001_00351",
            "IFD001_00352"
        ]
    },
    {
        "rowNumber": 31,
        "prefix": "Wadiah Savings_Location_Total",
        "section": "Wadiah Savings",
        "codes": [
            "IFD001_00353",
            "IFD001_00354",
            "IFD001_00355",
            "IFD001_00356",
            "IFD001_00357",
            "IFD001_00358",
            "IFD001_00359",
            "IFD001_00360",
            "IFD001_00361",
            "IFD001_00362",
            "IFD001_00363",
            "IFD001_00364",
            "IFD001_00365",
            "IFD001_00366",
            "IFD001_00367",
            "IFD001_00368"
        ]
    },
    {
        "rowNumber": 35,
        "prefix": "Amanah/Qard Demand/Current_Total_Male",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00369",
            "IFD001_00370",
            "IFD001_00371",
            "IFD001_00372",
            "IFD001_00373",
            "IFD001_00374",
            "IFD001_00375",
            "IFD001_00376",
            "IFD001_00377",
            "IFD001_00378",
            "IFD001_00379",
            "IFD001_00380",
            "IFD001_00381",
            "IFD001_00382",
            "IFD001_00383",
            "IFD001_00384"
        ]
    },
    {
        "rowNumber": 34,
        "prefix": "Amanah/Qard Demand/Current_Total_Female",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00385",
            "IFD001_00386",
            "IFD001_00387",
            "IFD001_00388",
            "IFD001_00389",
            "IFD001_00390",
            "IFD001_00391",
            "IFD001_00392",
            "IFD001_00393",
            "IFD001_00394",
            "IFD001_00395",
            "IFD001_00396",
            "IFD001_00397",
            "IFD001_00398",
            "IFD001_00399",
            "IFD001_00400"
        ]
    },
    {
        "rowNumber": 37,
        "prefix": "Amanah/Qard Demand/Current_Total_Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00401",
            "IFD001_00402",
            "IFD001_00403",
            "IFD001_00404",
            "IFD001_00405",
            "IFD001_00406",
            "IFD001_00407",
            "IFD001_00408",
            "IFD001_00409",
            "IFD001_00410",
            "IFD001_00411",
            "IFD001_00412",
            "IFD001_00413",
            "IFD001_00414",
            "IFD001_00415",
            "IFD001_00416"
        ]
    },
    {
        "rowNumber": 33,
        "prefix": "Amanah/Qard Demand/Current_Total_Business/Enterprise",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00417",
            "IFD001_00418",
            "IFD001_00419",
            "IFD001_00420",
            "IFD001_00421",
            "IFD001_00422",
            "IFD001_00423",
            "IFD001_00424",
            "IFD001_00425",
            "IFD001_00426",
            "IFD001_00427",
            "IFD001_00428",
            "IFD001_00429",
            "IFD001_00430",
            "IFD001_00431",
            "IFD001_00432"
        ]
    },
    {
        "rowNumber": 36,
        "prefix": "Amanah/Qard Demand/Current_Total_Non Business entity",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00433",
            "IFD001_00434",
            "IFD001_00435",
            "IFD001_00436",
            "IFD001_00437",
            "IFD001_00438",
            "IFD001_00439",
            "IFD001_00440",
            "IFD001_00441",
            "IFD001_00442",
            "IFD001_00443",
            "IFD001_00444",
            "IFD001_00445",
            "IFD001_00446",
            "IFD001_00447",
            "IFD001_00448"
        ]
    },
    {
        "rowNumber": 38,
        "prefix": "Amanah/Qard Demand/Current Accounts_Total",
        "section": "Amanah/Qard Demand/Current Accounts",
        "codes": [
            "IFD001_00449",
            "IFD001_00450",
            "IFD001_00451",
            "IFD001_00452",
            "IFD001_00453",
            "IFD001_00454",
            "IFD001_00455",
            "IFD001_00456",
            "IFD001_00457",
            "IFD001_00458",
            "IFD001_00459",
            "IFD001_00460",
            "IFD001_00461",
            "IFD001_00462",
            "IFD001_00463",
            "IFD001_00464"
        ]
    },
    {
        "rowNumber": 41,
        "prefix": "Amanah/Qard Demand/Current_Active_Male",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00465",
            "IFD001_00466",
            "IFD001_00467",
            "IFD001_00468",
            "IFD001_00469",
            "IFD001_00470",
            "IFD001_00471",
            "IFD001_00472",
            "IFD001_00473",
            "IFD001_00474",
            "IFD001_00475",
            "IFD001_00476",
            "IFD001_00477",
            "IFD001_00478",
            "IFD001_00479",
            "IFD001_00480"
        ]
    },
    {
        "rowNumber": 40,
        "prefix": "Amanah/Qard Demand/Current_Active_Female",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00481",
            "IFD001_00482",
            "IFD001_00483",
            "IFD001_00484",
            "IFD001_00485",
            "IFD001_00486",
            "IFD001_00487",
            "IFD001_00488",
            "IFD001_00489",
            "IFD001_00490",
            "IFD001_00491",
            "IFD001_00492",
            "IFD001_00493",
            "IFD001_00494",
            "IFD001_00495",
            "IFD001_00496"
        ]
    },
    {
        "rowNumber": 43,
        "prefix": "Amanah/Qard Demand/Current_Active_Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00497",
            "IFD001_00498",
            "IFD001_00499",
            "IFD001_00500",
            "IFD001_00501",
            "IFD001_00502",
            "IFD001_00503",
            "IFD001_00504",
            "IFD001_00505",
            "IFD001_00506",
            "IFD001_00507",
            "IFD001_00508",
            "IFD001_00509",
            "IFD001_00510",
            "IFD001_00511",
            "IFD001_00512"
        ]
    },
    {
        "rowNumber": 39,
        "prefix": "Amanah/Qard Demand/Current_Active_Business/Enterprise",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00513",
            "IFD001_00514",
            "IFD001_00515",
            "IFD001_00516",
            "IFD001_00517",
            "IFD001_00518",
            "IFD001_00519",
            "IFD001_00520",
            "IFD001_00521",
            "IFD001_00522",
            "IFD001_00523",
            "IFD001_00524",
            "IFD001_00525",
            "IFD001_00526",
            "IFD001_00527",
            "IFD001_00528"
        ]
    },
    {
        "rowNumber": 42,
        "prefix": "Amanah/Qard Demand/Current_Active_Non Business entity",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00529",
            "IFD001_00530",
            "IFD001_00531",
            "IFD001_00532",
            "IFD001_00533",
            "IFD001_00534",
            "IFD001_00535",
            "IFD001_00536",
            "IFD001_00537",
            "IFD001_00538",
            "IFD001_00539",
            "IFD001_00540",
            "IFD001_00541",
            "IFD001_00542",
            "IFD001_00543",
            "IFD001_00544"
        ]
    },
    {
        "rowNumber": 44,
        "prefix": "Amanah/Qard Demand/Current_Active_Total",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00545",
            "IFD001_00546",
            "IFD001_00547",
            "IFD001_00548",
            "IFD001_00549",
            "IFD001_00550",
            "IFD001_00551",
            "IFD001_00552",
            "IFD001_00553",
            "IFD001_00554",
            "IFD001_00555",
            "IFD001_00556",
            "IFD001_00557",
            "IFD001_00558",
            "IFD001_00559",
            "IFD001_00560"
        ]
    },
    {
        "rowNumber": 45,
        "prefix": "Amanah/Qard Demand/Current_Inactive_Total",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00561",
            "IFD001_00562",
            "IFD001_00563",
            "IFD001_00564",
            "IFD001_00565",
            "IFD001_00566",
            "IFD001_00567",
            "IFD001_00568",
            "IFD001_00569",
            "IFD001_00570",
            "IFD001_00571",
            "IFD001_00572",
            "IFD001_00573",
            "IFD001_00574",
            "IFD001_00575",
            "IFD001_00576"
        ]
    },
    {
        "rowNumber": 49,
        "prefix": "Amanah/Qard Demand/Current_Age_<18",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00577",
            "IFD001_00578",
            "IFD001_00579",
            "IFD001_00580",
            "IFD001_00581",
            "IFD001_00582",
            "IFD001_00583",
            "IFD001_00584",
            "IFD001_00585",
            "IFD001_00586",
            "IFD001_00587",
            "IFD001_00588",
            "IFD001_00589",
            "IFD001_00590",
            "IFD001_00591",
            "IFD001_00592"
        ]
    },
    {
        "rowNumber": 47,
        "prefix": "Amanah/Qard Demand/Current_Age_18-35",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00593",
            "IFD001_00594",
            "IFD001_00595",
            "IFD001_00596",
            "IFD001_00597",
            "IFD001_00598",
            "IFD001_00599",
            "IFD001_00600",
            "IFD001_00601",
            "IFD001_00602",
            "IFD001_00603",
            "IFD001_00604",
            "IFD001_00605",
            "IFD001_00606",
            "IFD001_00607",
            "IFD001_00608"
        ]
    },
    {
        "rowNumber": 48,
        "prefix": "Amanah/Qard Demand/Current_Age_36-60",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00609",
            "IFD001_00610",
            "IFD001_00611",
            "IFD001_00612",
            "IFD001_00613",
            "IFD001_00614",
            "IFD001_00615",
            "IFD001_00616",
            "IFD001_00617",
            "IFD001_00618",
            "IFD001_00619",
            "IFD001_00620",
            "IFD001_00621",
            "IFD001_00622",
            "IFD001_00623",
            "IFD001_00624"
        ]
    },
    {
        "rowNumber": 50,
        "prefix": "Amanah/Qard Demand/Current_Age_>60",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00625",
            "IFD001_00626",
            "IFD001_00627",
            "IFD001_00628",
            "IFD001_00629",
            "IFD001_00630",
            "IFD001_00631",
            "IFD001_00632",
            "IFD001_00633",
            "IFD001_00634",
            "IFD001_00635",
            "IFD001_00636",
            "IFD001_00637",
            "IFD001_00638",
            "IFD001_00639",
            "IFD001_00640"
        ]
    },
    {
        "rowNumber": 51,
        "prefix": "Amanah/Qard Demand/Current_Age_Not Specified",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00641",
            "IFD001_00642",
            "IFD001_00643",
            "IFD001_00644",
            "IFD001_00645",
            "IFD001_00646",
            "IFD001_00647",
            "IFD001_00648",
            "IFD001_00649",
            "IFD001_00650",
            "IFD001_00651",
            "IFD001_00652",
            "IFD001_00653",
            "IFD001_00654",
            "IFD001_00655",
            "IFD001_00656"
        ]
    },
    {
        "rowNumber": 52,
        "prefix": "Amanah/Qard Demand/Current_Age_Total",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00657",
            "IFD001_00658",
            "IFD001_00659",
            "IFD001_00660",
            "IFD001_00661",
            "IFD001_00662",
            "IFD001_00663",
            "IFD001_00664",
            "IFD001_00665",
            "IFD001_00666",
            "IFD001_00667",
            "IFD001_00668",
            "IFD001_00669",
            "IFD001_00670",
            "IFD001_00671",
            "IFD001_00672"
        ]
    },
    {
        "rowNumber": 54,
        "prefix": "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00673",
            "IFD001_00674",
            "IFD001_00675",
            "IFD001_00676",
            "IFD001_00677",
            "IFD001_00678",
            "IFD001_00679",
            "IFD001_00680",
            "IFD001_00681",
            "IFD001_00682",
            "IFD001_00683",
            "IFD001_00684",
            "IFD001_00685",
            "IFD001_00686",
            "IFD001_00687",
            "IFD001_00688"
        ]
    },
    {
        "rowNumber": 55,
        "prefix": "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00689",
            "IFD001_00690",
            "IFD001_00691",
            "IFD001_00692",
            "IFD001_00693",
            "IFD001_00694",
            "IFD001_00695",
            "IFD001_00696",
            "IFD001_00697",
            "IFD001_00698",
            "IFD001_00699",
            "IFD001_00700",
            "IFD001_00701",
            "IFD001_00702",
            "IFD001_00703",
            "IFD001_00704"
        ]
    },
    {
        "rowNumber": 56,
        "prefix": "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00705",
            "IFD001_00706",
            "IFD001_00707",
            "IFD001_00708",
            "IFD001_00709",
            "IFD001_00710",
            "IFD001_00711",
            "IFD001_00712",
            "IFD001_00713",
            "IFD001_00714",
            "IFD001_00715",
            "IFD001_00716",
            "IFD001_00717",
            "IFD001_00718",
            "IFD001_00719",
            "IFD001_00720"
        ]
    },
    {
        "rowNumber": 57,
        "prefix": "Amanah/Qard Demand/Current_Location_Total",
        "section": "Amanah/Qard Demand/Current",
        "codes": [
            "IFD001_00721",
            "IFD001_00722",
            "IFD001_00723",
            "IFD001_00724",
            "IFD001_00725",
            "IFD001_00726",
            "IFD001_00727",
            "IFD001_00728",
            "IFD001_00729",
            "IFD001_00730",
            "IFD001_00731",
            "IFD001_00732",
            "IFD001_00733",
            "IFD001_00734",
            "IFD001_00735",
            "IFD001_00736"
        ]
    },
    {
        "rowNumber": 61,
        "prefix": "Mudarabah Time/Fixed_Total_Male",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00737",
            "IFD001_00738",
            "IFD001_00739",
            "IFD001_00740",
            "IFD001_00741",
            "IFD001_00742",
            "IFD001_00743",
            "IFD001_00744",
            "IFD001_00745",
            "IFD001_00746",
            "IFD001_00747",
            "IFD001_00748",
            "IFD001_00749",
            "IFD001_00750",
            "IFD001_00751",
            "IFD001_00752"
        ]
    },
    {
        "rowNumber": 60,
        "prefix": "Mudarabah Time/Fixed_Total_Female",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00753",
            "IFD001_00754",
            "IFD001_00755",
            "IFD001_00756",
            "IFD001_00757",
            "IFD001_00758",
            "IFD001_00759",
            "IFD001_00760",
            "IFD001_00761",
            "IFD001_00762",
            "IFD001_00763",
            "IFD001_00764",
            "IFD001_00765",
            "IFD001_00766",
            "IFD001_00767",
            "IFD001_00768"
        ]
    },
    {
        "rowNumber": 0,
        "prefix": "Mudarabah Time/Fixed_Total_Not Specified",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00769",
            "IFD001_00770",
            "IFD001_00771",
            "IFD001_00772",
            "IFD001_00773",
            "IFD001_00774",
            "IFD001_00775",
            "IFD001_00776",
            "IFD001_00777",
            "IFD001_00778",
            "IFD001_00779",
            "IFD001_00780",
            "IFD001_00781",
            "IFD001_00782",
            "IFD001_00783",
            "IFD001_00784"
        ]
    },
    {
        "rowNumber": 59,
        "prefix": "Mudarabah Time/Fixed_Total_Business/Enterprise",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00785",
            "IFD001_00786",
            "IFD001_00787",
            "IFD001_00788",
            "IFD001_00789",
            "IFD001_00790",
            "IFD001_00791",
            "IFD001_00792",
            "IFD001_00793",
            "IFD001_00794",
            "IFD001_00795",
            "IFD001_00796",
            "IFD001_00797",
            "IFD001_00798",
            "IFD001_00799",
            "IFD001_00800"
        ]
    },
    {
        "rowNumber": 0,
        "prefix": "Mudarabah Time/Fixed_Total_Non Business entity",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00801",
            "IFD001_00802",
            "IFD001_00803",
            "IFD001_00804",
            "IFD001_00805",
            "IFD001_00806",
            "IFD001_00807",
            "IFD001_00808",
            "IFD001_00809",
            "IFD001_00810",
            "IFD001_00811",
            "IFD001_00812",
            "IFD001_00813",
            "IFD001_00814",
            "IFD001_00815",
            "IFD001_00816"
        ]
    },
    {
        "rowNumber": 62,
        "prefix": "Mudarabah Time/Fixed Deposit Accounts_Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts",
        "codes": [
            "IFD001_00817",
            "IFD001_00818",
            "IFD001_00819",
            "IFD001_00820",
            "IFD001_00821",
            "IFD001_00822",
            "IFD001_00823",
            "IFD001_00824",
            "IFD001_00825",
            "IFD001_00826",
            "IFD001_00827",
            "IFD001_00828",
            "IFD001_00829",
            "IFD001_00830",
            "IFD001_00831",
            "IFD001_00832"
        ]
    },
    {
        "rowNumber": 65,
        "prefix": "Mudarabah Time/Fixed_Active_Male",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00833",
            "IFD001_00834",
            "IFD001_00835",
            "IFD001_00836",
            "IFD001_00837",
            "IFD001_00838",
            "IFD001_00839",
            "IFD001_00840",
            "IFD001_00841",
            "IFD001_00842",
            "IFD001_00843",
            "IFD001_00844",
            "IFD001_00845",
            "IFD001_00846",
            "IFD001_00847",
            "IFD001_00848"
        ]
    },
    {
        "rowNumber": 64,
        "prefix": "Mudarabah Time/Fixed_Active_Female",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00849",
            "IFD001_00850",
            "IFD001_00851",
            "IFD001_00852",
            "IFD001_00853",
            "IFD001_00854",
            "IFD001_00855",
            "IFD001_00856",
            "IFD001_00857",
            "IFD001_00858",
            "IFD001_00859",
            "IFD001_00860",
            "IFD001_00861",
            "IFD001_00862",
            "IFD001_00863",
            "IFD001_00864"
        ]
    },
    {
        "rowNumber": 0,
        "prefix": "Mudarabah Time/Fixed_Active_Not Specified",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00865",
            "IFD001_00866",
            "IFD001_00867",
            "IFD001_00868",
            "IFD001_00869",
            "IFD001_00870",
            "IFD001_00871",
            "IFD001_00872",
            "IFD001_00873",
            "IFD001_00874",
            "IFD001_00875",
            "IFD001_00876",
            "IFD001_00877",
            "IFD001_00878",
            "IFD001_00879",
            "IFD001_00880"
        ]
    },
    {
        "rowNumber": 63,
        "prefix": "Mudarabah Time/Fixed_Active_Business/Enterprise",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00881",
            "IFD001_00882",
            "IFD001_00883",
            "IFD001_00884",
            "IFD001_00885",
            "IFD001_00886",
            "IFD001_00887",
            "IFD001_00888",
            "IFD001_00889",
            "IFD001_00890",
            "IFD001_00891",
            "IFD001_00892",
            "IFD001_00893",
            "IFD001_00894",
            "IFD001_00895",
            "IFD001_00896"
        ]
    },
    {
        "rowNumber": 0,
        "prefix": "Mudarabah Time/Fixed_Active_Non Business entity",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00897",
            "IFD001_00898",
            "IFD001_00899",
            "IFD001_00900",
            "IFD001_00901",
            "IFD001_00902",
            "IFD001_00903",
            "IFD001_00904",
            "IFD001_00905",
            "IFD001_00906",
            "IFD001_00907",
            "IFD001_00908",
            "IFD001_00909",
            "IFD001_00910",
            "IFD001_00911",
            "IFD001_00912"
        ]
    },
    {
        "rowNumber": 66,
        "prefix": "Mudarabah Time/Fixed_Active_Total",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00913",
            "IFD001_00914",
            "IFD001_00915",
            "IFD001_00916",
            "IFD001_00917",
            "IFD001_00918",
            "IFD001_00919",
            "IFD001_00920",
            "IFD001_00921",
            "IFD001_00922",
            "IFD001_00923",
            "IFD001_00924",
            "IFD001_00925",
            "IFD001_00926",
            "IFD001_00927",
            "IFD001_00928"
        ]
    },
    {
        "rowNumber": 67,
        "prefix": "Mudarabah Time/Fixed_Inactive_Total",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00929",
            "IFD001_00930",
            "IFD001_00931",
            "IFD001_00932",
            "IFD001_00933",
            "IFD001_00934",
            "IFD001_00935",
            "IFD001_00936",
            "IFD001_00937",
            "IFD001_00938",
            "IFD001_00939",
            "IFD001_00940",
            "IFD001_00941",
            "IFD001_00942",
            "IFD001_00943",
            "IFD001_00944"
        ]
    },
    {
        "rowNumber": 0,
        "prefix": "Mudarabah Time/Fixed_Age_<18",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00945",
            "IFD001_00946",
            "IFD001_00947",
            "IFD001_00948",
            "IFD001_00949",
            "IFD001_00950",
            "IFD001_00951",
            "IFD001_00952",
            "IFD001_00953",
            "IFD001_00954",
            "IFD001_00955",
            "IFD001_00956",
            "IFD001_00957",
            "IFD001_00958",
            "IFD001_00959",
            "IFD001_00960"
        ]
    },
    {
        "rowNumber": 69,
        "prefix": "Mudarabah Time/Fixed_Age_18-35",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00961",
            "IFD001_00962",
            "IFD001_00963",
            "IFD001_00964",
            "IFD001_00965",
            "IFD001_00966",
            "IFD001_00967",
            "IFD001_00968",
            "IFD001_00969",
            "IFD001_00970",
            "IFD001_00971",
            "IFD001_00972",
            "IFD001_00973",
            "IFD001_00974",
            "IFD001_00975",
            "IFD001_00976"
        ]
    },
    {
        "rowNumber": 70,
        "prefix": "Mudarabah Time/Fixed_Age_36-60",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00977",
            "IFD001_00978",
            "IFD001_00979",
            "IFD001_00980",
            "IFD001_00981",
            "IFD001_00982",
            "IFD001_00983",
            "IFD001_00984",
            "IFD001_00985",
            "IFD001_00986",
            "IFD001_00987",
            "IFD001_00988",
            "IFD001_00989",
            "IFD001_00990",
            "IFD001_00991",
            "IFD001_00992"
        ]
    },
    {
        "rowNumber": 71,
        "prefix": "Mudarabah Time/Fixed_Age_>60",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_00993",
            "IFD001_00994",
            "IFD001_00995",
            "IFD001_00996",
            "IFD001_00997",
            "IFD001_00998",
            "IFD001_00999",
            "IFD001_01000",
            "IFD001_01001",
            "IFD001_01002",
            "IFD001_01003",
            "IFD001_01004",
            "IFD001_01005",
            "IFD001_01006",
            "IFD001_01007",
            "IFD001_01008"
        ]
    },
    {
        "rowNumber": 72,
        "prefix": "Mudarabah Time/Fixed_Age_Not Specified",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_01009",
            "IFD001_01010",
            "IFD001_01011",
            "IFD001_01012",
            "IFD001_01013",
            "IFD001_01014",
            "IFD001_01015",
            "IFD001_01016",
            "IFD001_01017",
            "IFD001_01018",
            "IFD001_01019",
            "IFD001_01020",
            "IFD001_01021",
            "IFD001_01022",
            "IFD001_01023",
            "IFD001_01024"
        ]
    },
    {
        "rowNumber": 73,
        "prefix": "Mudarabah Time/Fixed_Age_Total",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_01025",
            "IFD001_01026",
            "IFD001_01027",
            "IFD001_01028",
            "IFD001_01029",
            "IFD001_01030",
            "IFD001_01031",
            "IFD001_01032",
            "IFD001_01033",
            "IFD001_01034",
            "IFD001_01035",
            "IFD001_01036",
            "IFD001_01037",
            "IFD001_01038",
            "IFD001_01039",
            "IFD001_01040"
        ]
    },
    {
        "rowNumber": 75,
        "prefix": "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_01041",
            "IFD001_01042",
            "IFD001_01043",
            "IFD001_01044",
            "IFD001_01045",
            "IFD001_01046",
            "IFD001_01047",
            "IFD001_01048",
            "IFD001_01049",
            "IFD001_01050",
            "IFD001_01051",
            "IFD001_01052",
            "IFD001_01053",
            "IFD001_01054",
            "IFD001_01055",
            "IFD001_01056"
        ]
    },
    {
        "rowNumber": 76,
        "prefix": "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_01057",
            "IFD001_01058",
            "IFD001_01059",
            "IFD001_01060",
            "IFD001_01061",
            "IFD001_01062",
            "IFD001_01063",
            "IFD001_01064",
            "IFD001_01065",
            "IFD001_01066",
            "IFD001_01067",
            "IFD001_01068",
            "IFD001_01069",
            "IFD001_01070",
            "IFD001_01071",
            "IFD001_01072"
        ]
    },
    {
        "rowNumber": 77,
        "prefix": "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_01073",
            "IFD001_01074",
            "IFD001_01075",
            "IFD001_01076",
            "IFD001_01077",
            "IFD001_01078",
            "IFD001_01079",
            "IFD001_01080",
            "IFD001_01081",
            "IFD001_01082",
            "IFD001_01083",
            "IFD001_01084",
            "IFD001_01085",
            "IFD001_01086",
            "IFD001_01087",
            "IFD001_01088"
        ]
    },
    {
        "rowNumber": 78,
        "prefix": "Mudarabah Time/Fixed_Location_Total",
        "section": "Mudarabah Time/Fixed",
        "codes": [
            "IFD001_01089",
            "IFD001_01090",
            "IFD001_01091",
            "IFD001_01092",
            "IFD001_01093",
            "IFD001_01094",
            "IFD001_01095",
            "IFD001_01096",
            "IFD001_01097",
            "IFD001_01098",
            "IFD001_01099",
            "IFD001_01100",
            "IFD001_01101",
            "IFD001_01102",
            "IFD001_01103",
            "IFD001_01104"
        ]
    },
    {
        "rowNumber": 80,
        "prefix": "Total Deposit Accounts_Wadiah Savings Accounts",
        "section": "Total Deposit Accounts",
        "codes": [
            "IFD001_01105",
            "IFD001_01106",
            "IFD001_01107",
            "IFD001_01108",
            "IFD001_01109",
            "IFD001_01110",
            "IFD001_01111",
            "IFD001_01112",
            "IFD001_01113",
            "IFD001_01114",
            "IFD001_01115",
            "IFD001_01116",
            "IFD001_01117",
            "IFD001_01118",
            "IFD001_01119",
            "IFD001_01120"
        ]
    },
    {
        "rowNumber": 81,
        "prefix": "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts",
        "section": "Total Deposit Accounts",
        "codes": [
            "IFD001_01121",
            "IFD001_01122",
            "IFD001_01123",
            "IFD001_01124",
            "IFD001_01125",
            "IFD001_01126",
            "IFD001_01127",
            "IFD001_01128",
            "IFD001_01129",
            "IFD001_01130",
            "IFD001_01131",
            "IFD001_01132",
            "IFD001_01133",
            "IFD001_01134",
            "IFD001_01135",
            "IFD001_01136"
        ]
    },
    {
        "rowNumber": 82,
        "prefix": "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts",
        "section": "Total Deposit Accounts",
        "codes": [
            "IFD001_01137",
            "IFD001_01138",
            "IFD001_01139",
            "IFD001_01140",
            "IFD001_01141",
            "IFD001_01142",
            "IFD001_01143",
            "IFD001_01144",
            "IFD001_01145",
            "IFD001_01146",
            "IFD001_01147",
            "IFD001_01148",
            "IFD001_01149",
            "IFD001_01150",
            "IFD001_01151",
            "IFD001_01152"
        ]
    },
    {
        "rowNumber": 83,
        "prefix": "Total Deposit Accounts_Total",
        "section": "Total Deposit Accounts",
        "codes": [
            "IFD001_01153",
            "IFD001_01154",
            "IFD001_01155",
            "IFD001_01156",
            "IFD001_01157",
            "IFD001_01158",
            "IFD001_01159",
            "IFD001_01160",
            "IFD001_01161",
            "IFD001_01162",
            "IFD001_01163",
            "IFD001_01164",
            "IFD001_01165",
            "IFD001_01166",
            "IFD001_01167",
            "IFD001_01168"
        ]
    },
    {
        "rowNumber": 85,
        "prefix": "Unique Depositors_Wadiah Savings Accounts",
        "section": "Unique Depositors",
        "codes": [
            "IFD001_01169",
            "IFD001_01170",
            "IFD001_01171",
            "IFD001_01172",
            "IFD001_01173",
            "IFD001_01174",
            "IFD001_01175",
            "IFD001_01176",
            "IFD001_01177",
            "IFD001_01178",
            "IFD001_01179",
            "IFD001_01180",
            "IFD001_01181",
            "IFD001_01182",
            "IFD001_01183",
            "IFD001_01184"
        ]
    },
    {
        "rowNumber": 86,
        "prefix": "Unique Depositors_Amanah/Qard Demand/Current Accounts",
        "section": "Unique Depositors",
        "codes": [
            "IFD001_01185",
            "IFD001_01186",
            "IFD001_01187",
            "IFD001_01188",
            "IFD001_01189",
            "IFD001_01190",
            "IFD001_01191",
            "IFD001_01192",
            "IFD001_01193",
            "IFD001_01194",
            "IFD001_01195",
            "IFD001_01196",
            "IFD001_01197",
            "IFD001_01198",
            "IFD001_01199",
            "IFD001_01200"
        ]
    },
    {
        "rowNumber": 87,
        "prefix": "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts",
        "section": "Unique Depositors",
        "codes": [
            "IFD001_01201",
            "IFD001_01202",
            "IFD001_01203",
            "IFD001_01204",
            "IFD001_01205",
            "IFD001_01206",
            "IFD001_01207",
            "IFD001_01208",
            "IFD001_01209",
            "IFD001_01210",
            "IFD001_01211",
            "IFD001_01212",
            "IFD001_01213",
            "IFD001_01214",
            "IFD001_01215",
            "IFD001_01216"
        ]
    },
    {
        "rowNumber": 88,
        "prefix": "Unique Depositors_Total",
        "section": "Unique Depositors",
        "codes": [
            "IFD001_01217",
            "IFD001_01218",
            "IFD001_01219",
            "IFD001_01220",
            "IFD001_01221",
            "IFD001_01222",
            "IFD001_01223",
            "IFD001_01224",
            "IFD001_01225",
            "IFD001_01226",
            "IFD001_01227",
            "IFD001_01228",
            "IFD001_01229",
            "IFD001_01230",
            "IFD001_01231",
            "IFD001_01232"
        ]
    },
    {
        "rowNumber": 92,
        "prefix": "Wadiah Savings Accounts Outstanding Balance_Male",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "codes": [
            "IFD001_01233",
            "IFD001_01234",
            "IFD001_01235",
            "IFD001_01236",
            "IFD001_01237",
            "IFD001_01238",
            "IFD001_01239",
            "IFD001_01240",
            "IFD001_01241",
            "IFD001_01242",
            "IFD001_01243",
            "IFD001_01244",
            "IFD001_01245",
            "IFD001_01246",
            "IFD001_01247",
            "IFD001_01248"
        ]
    },
    {
        "rowNumber": 91,
        "prefix": "Wadiah Savings Accounts Outstanding Balance_Female",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "codes": [
            "IFD001_01249",
            "IFD001_01250",
            "IFD001_01251",
            "IFD001_01252",
            "IFD001_01253",
            "IFD001_01254",
            "IFD001_01255",
            "IFD001_01256",
            "IFD001_01257",
            "IFD001_01258",
            "IFD001_01259",
            "IFD001_01260",
            "IFD001_01261",
            "IFD001_01262",
            "IFD001_01263",
            "IFD001_01264"
        ]
    },
    {
        "rowNumber": 94,
        "prefix": "Wadiah Savings Accounts Outstanding Balance_Not Specified",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "codes": [
            "IFD001_01265",
            "IFD001_01266",
            "IFD001_01267",
            "IFD001_01268",
            "IFD001_01269",
            "IFD001_01270",
            "IFD001_01271",
            "IFD001_01272",
            "IFD001_01273",
            "IFD001_01274",
            "IFD001_01275",
            "IFD001_01276",
            "IFD001_01277",
            "IFD001_01278",
            "IFD001_01279",
            "IFD001_01280"
        ]
    },
    {
        "rowNumber": 90,
        "prefix": "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "codes": [
            "IFD001_01281",
            "IFD001_01282",
            "IFD001_01283",
            "IFD001_01284",
            "IFD001_01285",
            "IFD001_01286",
            "IFD001_01287",
            "IFD001_01288",
            "IFD001_01289",
            "IFD001_01290",
            "IFD001_01291",
            "IFD001_01292",
            "IFD001_01293",
            "IFD001_01294",
            "IFD001_01295",
            "IFD001_01296"
        ]
    },
    {
        "rowNumber": 93,
        "prefix": "Wadiah Savings Accounts Outstanding Balance_Non Business entity",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "codes": [
            "IFD001_01297",
            "IFD001_01298",
            "IFD001_01299",
            "IFD001_01300",
            "IFD001_01301",
            "IFD001_01302",
            "IFD001_01303",
            "IFD001_01304",
            "IFD001_01305",
            "IFD001_01306",
            "IFD001_01307",
            "IFD001_01308",
            "IFD001_01309",
            "IFD001_01310",
            "IFD001_01311",
            "IFD001_01312"
        ]
    },
    {
        "rowNumber": 95,
        "prefix": "Wadiah Savings Accounts Outstanding Balance_Total",
        "section": "Wadiah Savings Accounts Outstanding Balance",
        "codes": [
            "IFD001_01313",
            "IFD001_01314",
            "IFD001_01315",
            "IFD001_01316",
            "IFD001_01317",
            "IFD001_01318",
            "IFD001_01319",
            "IFD001_01320",
            "IFD001_01321",
            "IFD001_01322",
            "IFD001_01323",
            "IFD001_01324",
            "IFD001_01325",
            "IFD001_01326",
            "IFD001_01327",
            "IFD001_01328"
        ]
    },
    {
        "rowNumber": 99,
        "prefix": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "codes": [
            "IFD001_01329",
            "IFD001_01330",
            "IFD001_01331",
            "IFD001_01332",
            "IFD001_01333",
            "IFD001_01334",
            "IFD001_01335",
            "IFD001_01336",
            "IFD001_01337",
            "IFD001_01338",
            "IFD001_01339",
            "IFD001_01340",
            "IFD001_01341",
            "IFD001_01342",
            "IFD001_01343",
            "IFD001_01344"
        ]
    },
    {
        "rowNumber": 98,
        "prefix": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "codes": [
            "IFD001_01345",
            "IFD001_01346",
            "IFD001_01347",
            "IFD001_01348",
            "IFD001_01349",
            "IFD001_01350",
            "IFD001_01351",
            "IFD001_01352",
            "IFD001_01353",
            "IFD001_01354",
            "IFD001_01355",
            "IFD001_01356",
            "IFD001_01357",
            "IFD001_01358",
            "IFD001_01359",
            "IFD001_01360"
        ]
    },
    {
        "rowNumber": 101,
        "prefix": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "codes": [
            "IFD001_01361",
            "IFD001_01362",
            "IFD001_01363",
            "IFD001_01364",
            "IFD001_01365",
            "IFD001_01366",
            "IFD001_01367",
            "IFD001_01368",
            "IFD001_01369",
            "IFD001_01370",
            "IFD001_01371",
            "IFD001_01372",
            "IFD001_01373",
            "IFD001_01374",
            "IFD001_01375",
            "IFD001_01376"
        ]
    },
    {
        "rowNumber": 97,
        "prefix": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "codes": [
            "IFD001_01377",
            "IFD001_01378",
            "IFD001_01379",
            "IFD001_01380",
            "IFD001_01381",
            "IFD001_01382",
            "IFD001_01383",
            "IFD001_01384",
            "IFD001_01385",
            "IFD001_01386",
            "IFD001_01387",
            "IFD001_01388",
            "IFD001_01389",
            "IFD001_01390",
            "IFD001_01391",
            "IFD001_01392"
        ]
    },
    {
        "rowNumber": 100,
        "prefix": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "codes": [
            "IFD001_01393",
            "IFD001_01394",
            "IFD001_01395",
            "IFD001_01396",
            "IFD001_01397",
            "IFD001_01398",
            "IFD001_01399",
            "IFD001_01400",
            "IFD001_01401",
            "IFD001_01402",
            "IFD001_01403",
            "IFD001_01404",
            "IFD001_01405",
            "IFD001_01406",
            "IFD001_01407",
            "IFD001_01408"
        ]
    },
    {
        "rowNumber": 102,
        "prefix": "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total",
        "section": "Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "codes": [
            "IFD001_01409",
            "IFD001_01410",
            "IFD001_01411",
            "IFD001_01412",
            "IFD001_01413",
            "IFD001_01414",
            "IFD001_01415",
            "IFD001_01416",
            "IFD001_01417",
            "IFD001_01418",
            "IFD001_01419",
            "IFD001_01420",
            "IFD001_01421",
            "IFD001_01422",
            "IFD001_01423",
            "IFD001_01424"
        ]
    },
    {
        "rowNumber": 106,
        "prefix": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "codes": [
            "IFD001_01425",
            "IFD001_01426",
            "IFD001_01427",
            "IFD001_01428",
            "IFD001_01429",
            "IFD001_01430",
            "IFD001_01431",
            "IFD001_01432",
            "IFD001_01433",
            "IFD001_01434",
            "IFD001_01435",
            "IFD001_01436",
            "IFD001_01437",
            "IFD001_01438",
            "IFD001_01439",
            "IFD001_01440"
        ]
    },
    {
        "rowNumber": 105,
        "prefix": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "codes": [
            "IFD001_01441",
            "IFD001_01442",
            "IFD001_01443",
            "IFD001_01444",
            "IFD001_01445",
            "IFD001_01446",
            "IFD001_01447",
            "IFD001_01448",
            "IFD001_01449",
            "IFD001_01450",
            "IFD001_01451",
            "IFD001_01452",
            "IFD001_01453",
            "IFD001_01454",
            "IFD001_01455",
            "IFD001_01456"
        ]
    },
    {
        "rowNumber": 0,
        "prefix": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "codes": [
            "IFD001_01457",
            "IFD001_01458",
            "IFD001_01459",
            "IFD001_01460",
            "IFD001_01461",
            "IFD001_01462",
            "IFD001_01463",
            "IFD001_01464",
            "IFD001_01465",
            "IFD001_01466",
            "IFD001_01467",
            "IFD001_01468",
            "IFD001_01469",
            "IFD001_01470",
            "IFD001_01471",
            "IFD001_01472"
        ]
    },
    {
        "rowNumber": 104,
        "prefix": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "codes": [
            "IFD001_01473",
            "IFD001_01474",
            "IFD001_01475",
            "IFD001_01476",
            "IFD001_01477",
            "IFD001_01478",
            "IFD001_01479",
            "IFD001_01480",
            "IFD001_01481",
            "IFD001_01482",
            "IFD001_01483",
            "IFD001_01484",
            "IFD001_01485",
            "IFD001_01486",
            "IFD001_01487",
            "IFD001_01488"
        ]
    },
    {
        "rowNumber": 0,
        "prefix": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "codes": [
            "IFD001_01489",
            "IFD001_01490",
            "IFD001_01491",
            "IFD001_01492",
            "IFD001_01493",
            "IFD001_01494",
            "IFD001_01495",
            "IFD001_01496",
            "IFD001_01497",
            "IFD001_01498",
            "IFD001_01499",
            "IFD001_01500",
            "IFD001_01501",
            "IFD001_01502",
            "IFD001_01503",
            "IFD001_01504"
        ]
    },
    {
        "rowNumber": 107,
        "prefix": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total",
        "section": "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "codes": [
            "IFD001_01505",
            "IFD001_01506",
            "IFD001_01507",
            "IFD001_01508",
            "IFD001_01509",
            "IFD001_01510",
            "IFD001_01511",
            "IFD001_01512",
            "IFD001_01513",
            "IFD001_01514",
            "IFD001_01515",
            "IFD001_01516",
            "IFD001_01517",
            "IFD001_01518",
            "IFD001_01519",
            "IFD001_01520"
        ]
    },
    {
        "rowNumber": 109,
        "prefix": "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance",
        "section": "Total Outstanding Balance",
        "codes": [
            "IFD001_01521",
            "IFD001_01522",
            "IFD001_01523",
            "IFD001_01524",
            "IFD001_01525",
            "IFD001_01526",
            "IFD001_01527",
            "IFD001_01528",
            "IFD001_01529",
            "IFD001_01530",
            "IFD001_01531",
            "IFD001_01532",
            "IFD001_01533",
            "IFD001_01534",
            "IFD001_01535",
            "IFD001_01536"
        ]
    },
    {
        "rowNumber": 110,
        "prefix": "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance",
        "section": "Total Outstanding Balance",
        "codes": [
            "IFD001_01537",
            "IFD001_01538",
            "IFD001_01539",
            "IFD001_01540",
            "IFD001_01541",
            "IFD001_01542",
            "IFD001_01543",
            "IFD001_01544",
            "IFD001_01545",
            "IFD001_01546",
            "IFD001_01547",
            "IFD001_01548",
            "IFD001_01549",
            "IFD001_01550",
            "IFD001_01551",
            "IFD001_01552"
        ]
    },
    {
        "rowNumber": 111,
        "prefix": "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance",
        "section": "Total Outstanding Balance",
        "codes": [
            "IFD001_01553",
            "IFD001_01554",
            "IFD001_01555",
            "IFD001_01556",
            "IFD001_01557",
            "IFD001_01558",
            "IFD001_01559",
            "IFD001_01560",
            "IFD001_01561",
            "IFD001_01562",
            "IFD001_01563",
            "IFD001_01564",
            "IFD001_01565",
            "IFD001_01566",
            "IFD001_01567",
            "IFD001_01568"
        ]
    },
    {
        "rowNumber": 112,
        "prefix": "Total Outstanding Balance_Total",
        "section": "Total Outstanding Balance",
        "codes": [
            "IFD001_01569",
            "IFD001_01570",
            "IFD001_01571",
            "IFD001_01572",
            "IFD001_01573",
            "IFD001_01574",
            "IFD001_01575",
            "IFD001_01576",
            "IFD001_01577",
            "IFD001_01578",
            "IFD001_01579",
            "IFD001_01580",
            "IFD001_01581",
            "IFD001_01582",
            "IFD001_01583",
            "IFD001_01584"
        ]
    }
];

export const IFD001_PREFIX_TO_ROW: Record<string, number> = {
    "Wadiah Savings_Total_Male": 9,
    "Wadiah Savings_Total_Female": 8,
    "Wadiah Savings_Total_Not Specified": 11,
    "Wadiah Savings_Total_Business/Enterprise": 7,
    "Wadiah Savings_Total_Non Business entity": 10,
    "Wadiah Savings Accounts_Total": 12,
    "Wadiah Savings_Active_Male": 15,
    "Wadiah Savings_Active_Female": 14,
    "Wadiah Savings_Active_Not Specified": 17,
    "Wadiah Savings_Active_Business/Enterprise": 13,
    "Wadiah Savings_Active_Non Business entity": 16,
    "Wadiah Savings_Active_Total": 18,
    "Wadiah Savings_Inactive_Total": 19,
    "Wadiah Savings_Age_<18": 23,
    "Wadiah Savings_Age_18-35": 21,
    "Wadiah Savings_Age_36-60": 22,
    "Wadiah Savings_Age_>60": 24,
    "Wadiah Savings_Age_Not Specified": 25,
    "Wadiah Savings_Age_Total": 26,
    "Wadiah Savings_Location_Regional Capital / Chartered City": 28,
    "Wadiah Savings_Location_Other Urban Centres (Towns)": 29,
    "Wadiah Savings_Location_Rural Areas and Other Localities": 30,
    "Wadiah Savings_Location_Total": 31,
    "Amanah/Qard Demand/Current_Total_Male": 35,
    "Amanah/Qard Demand/Current_Total_Female": 34,
    "Amanah/Qard Demand/Current_Total_Not Specified": 37,
    "Amanah/Qard Demand/Current_Total_Business/Enterprise": 33,
    "Amanah/Qard Demand/Current_Total_Non Business entity": 36,
    "Amanah/Qard Demand/Current Accounts_Total": 38,
    "Amanah/Qard Demand/Current_Active_Male": 41,
    "Amanah/Qard Demand/Current_Active_Female": 40,
    "Amanah/Qard Demand/Current_Active_Not Specified": 43,
    "Amanah/Qard Demand/Current_Active_Business/Enterprise": 39,
    "Amanah/Qard Demand/Current_Active_Non Business entity": 42,
    "Amanah/Qard Demand/Current_Active_Total": 44,
    "Amanah/Qard Demand/Current_Inactive_Total": 45,
    "Amanah/Qard Demand/Current_Age_<18": 49,
    "Amanah/Qard Demand/Current_Age_18-35": 47,
    "Amanah/Qard Demand/Current_Age_36-60": 48,
    "Amanah/Qard Demand/Current_Age_>60": 50,
    "Amanah/Qard Demand/Current_Age_Not Specified": 51,
    "Amanah/Qard Demand/Current_Age_Total": 52,
    "Amanah/Qard Demand/Current_Location_Regional Capital / Chartered City": 54,
    "Amanah/Qard Demand/Current_Location_Other Urban Centres (Towns)": 55,
    "Amanah/Qard Demand/Current_Location_Rural Areas and Other Localities": 56,
    "Amanah/Qard Demand/Current_Location_Total": 57,
    "Mudarabah Time/Fixed_Total_Male": 61,
    "Mudarabah Time/Fixed_Total_Female": 60,
    "Mudarabah Time/Fixed_Total_Not Specified": 0,
    "Mudarabah Time/Fixed_Total_Business/Enterprise": 59,
    "Mudarabah Time/Fixed_Total_Non Business entity": 0,
    "Mudarabah Time/Fixed Deposit Accounts_Total": 62,
    "Mudarabah Time/Fixed_Active_Male": 65,
    "Mudarabah Time/Fixed_Active_Female": 64,
    "Mudarabah Time/Fixed_Active_Not Specified": 0,
    "Mudarabah Time/Fixed_Active_Business/Enterprise": 63,
    "Mudarabah Time/Fixed_Active_Non Business entity": 0,
    "Mudarabah Time/Fixed_Active_Total": 66,
    "Mudarabah Time/Fixed_Inactive_Total": 67,
    "Mudarabah Time/Fixed_Age_<18": 0,
    "Mudarabah Time/Fixed_Age_18-35": 69,
    "Mudarabah Time/Fixed_Age_36-60": 70,
    "Mudarabah Time/Fixed_Age_>60": 71,
    "Mudarabah Time/Fixed_Age_Not Specified": 72,
    "Mudarabah Time/Fixed_Age_Total": 73,
    "Mudarabah Time/Fixed_Location_Regional Capital / Chartered City": 75,
    "Mudarabah Time/Fixed_Location_Other Urban Centres (Towns)": 76,
    "Mudarabah Time/Fixed_Location_Rural Areas and Other Localities": 77,
    "Mudarabah Time/Fixed_Location_Total": 78,
    "Total Deposit Accounts_Wadiah Savings Accounts": 80,
    "Total Deposit Accounts_Amanah/Qard Demand/Current Accounts": 81,
    "Total Deposit Accounts_Mudarabah Time/Fixed Deposit Accounts": 82,
    "Total Deposit Accounts_Total": 83,
    "Unique Depositors_Wadiah Savings Accounts": 85,
    "Unique Depositors_Amanah/Qard Demand/Current Accounts": 86,
    "Unique Depositors_Mudarabah Time/Fixed Deposit Accounts": 87,
    "Unique Depositors_Total": 88,
    "Wadiah Savings Accounts Outstanding Balance_Business/Enterprise": 90,
    "Wadiah Savings Accounts Outstanding Balance_Female": 91,
    "Wadiah Savings Accounts Outstanding Balance_Male": 92,
    "Wadiah Savings Accounts Outstanding Balance_Non Business entity": 93,
    "Wadiah Savings Accounts Outstanding Balance_Not Specified": 94,
    "Wadiah Savings Accounts Outstanding Balance_Total": 95,
    "Amanah/Qard Demand/Current Accounts Outstanding Balance_Business/Enterprise": 97,
    "Amanah/Qard Demand/Current Accounts Outstanding Balance_Female": 98,
    "Amanah/Qard Demand/Current Accounts Outstanding Balance_Male": 99,
    "Amanah/Qard Demand/Current Accounts Outstanding Balance_Non Business entity": 100,
    "Amanah/Qard Demand/Current Accounts Outstanding Balance_Not Specified": 101,
    "Amanah/Qard Demand/Current Accounts Outstanding Balance_Total": 102,
    "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Business/Enterprise": 104,
    "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Female": 105,
    "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Male": 106,
    "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Not Specified": 0,
    "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Non Business entity": 0,
    "Mudarabah Time/Fixed Deposit Accounts Outstanding Balance_Total": 107,
    "Total Outstanding Balance_Wadiah Savings Accounts Outstanding Balance": 109,
    "Total Outstanding Balance_Amanah/Qard Demand/Current Accounts Outstanding Balance": 110,
    "Total Outstanding Balance_Mudarabah Time/Fixed Deposit Accounts Outstanding Balance": 111,
    "Total Outstanding Balance_Total": 112
};

export const IFD001_CODE_META_MAP = new Map<string, IFD001ItemMeta>(
    IFD001_DESCRIPTIONS.map((item) => [item.code, item])
);

export const IFD001_CELL_TO_CODE_MAP = new Map<string, string>(
    IFD001_DESCRIPTIONS.filter((item) => item.row > 0).map((item) => [`${item.row}_${item.col}`, item.code])
);

export function IFD001Format(
    returnKey: string,
    instCode: string,
    finYear: number,
    startDate: string,
    endDate: string,
    valuesMap: Record<string, string>
): IFD001JsonData {
    return {
        ReturnKey: returnKey || "1IFD001",
        InstCode: instCode || "0000001",
        FinYear: Number(finYear) || new Date().getFullYear(),
        StartDate: startDate,
        EndDate: endDate,
        ReturnItemsList: IFD001_DESCRIPTIONS.map((item) => ({
            Code: item.code,
            Value: valuesMap[item.code] !== undefined ? valuesMap[item.code] : "",
            _description: item.desc,
            _dataType: "NUMERIC",
            _required: false
        }))
    };
}
