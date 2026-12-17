function formatDate(date, format = "DD/MM/YYYY"){
    const[year, month, day] = date.split("-");

    if(format === "MM/DD/YYYY"){
        return `${month}/${day}/${year}`;
    }

    if(format === "YYYY-MM-DD") {
        return `${year}-${month}-${day}`;
    }

    return `${day}/${month}/${year}`
}

export default formatDate;