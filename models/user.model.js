class User {
  constructor(
    gender,
    firstName,
    lastName,
    email,
    companyName,
    isSuscribed,
    password,
  ) {
    this.gender = gender;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.companyName = companyName;
    this.isSuscribed = isSuscribed;
    this.password = password;
  }
}

module.exports = { User };
