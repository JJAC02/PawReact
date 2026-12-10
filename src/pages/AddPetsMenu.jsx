import { Link } from 'react-router-dom'
import { CustomerSidebar } from '../layouts/Navigation.jsx'
import PageDocument from '../layouts/PageDocument.jsx'
import { useAddPet } from '../hooks/useAddPet.js'

const stylesheets = [
  '../styles/styles.css',
  '../styles/customer/sidebar.css',
  '../styles/customer/add-pets-menu.css',
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
  '../styles/paw-pattern.css',
]

export default function AddPetsMenu() {
  const bindings = useAddPet()
  return (
    <PageDocument title="Pawlendar | Dashboard" stylesheets={stylesheets}>
      <main className="dashboard-layout">
        <CustomerSidebar />
        <section className="content-panel">
          <div className="content-wrapper">
            <header className="dashboard-header">
              <h1>
                Add New Pet
              </h1>
              <p>
                 Fill in your pet's information below to add them to your Pawlendar account. 
              </p>
            </header>
            <hr />
            <form id="petForm" {...bindings["petForm"]}>
              <div className="input-group">
                <label htmlFor="pet_name" className="required">
                  Pet Name
                </label>
                <input type="text" id="pet_name" placeholder="Enter your pet's name" required name="pet_name" {...bindings["pet_name"]} />
              </div>
              <div className="form-row two-columns">
                <div className="input-group">
                  <label htmlFor="species" className="required">
                    Species
                  </label>
                  <select id="species" required name="species" {...bindings["species"]}>
                    <option value="">
                      Select Species
                    </option>
                    <option>
                      Dog
                    </option>
                    <option>
                      Cat
                    </option>
                    <option>
                      Rabbit
                    </option>
                    <option>
                      Bird
                    </option>
                    <option>
                      Other
                    </option>
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="breed" className="required">
                    Breed
                  </label>
                  <input type="text" id="breed" placeholder="Golden Retriever" name="breed" {...bindings["breed"]} />
                </div>
              </div>
              <div className="form-row four-columns">
                <div className="input-group">
                  <label htmlFor="gender" className="required">
                    Gender
                  </label>
                  <select id="gender" name="gender" {...bindings["gender"]}>
                    <option value="">
                      Select Gender
                    </option>
                    <option value="M">
                      Male ♂
                    </option>
                    <option value="F">
                      Female ♀
                    </option>
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="birth_date">
                    Date of Birth
                  </label>
                  <input type="date" id="birth_date" name="birth_date" {...bindings["birth_date"]} />
                </div>
                <div className="input-group">
                  <label htmlFor="weight">
                    Weight (kg)
                  </label>
                  <input type="number" id="weight" min="0" step="0.1" name="weight" {...bindings["weight"]} />
                </div>
                <div className="input-group">
                  <label htmlFor="size" className="required">
                    Size
                  </label>
                  <select id="size" name="size" {...bindings["size"]}>
                    <option value="">
                      Select Size
                    </option>
                    <option>
                      Small
                    </option>
                    <option>
                      Medium
                    </option>
                    <option>
                      Large
                    </option>
                    <option>
                      Extra Large
                    </option>
                  </select>
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="vaccination">
                  Vaccination Proof
                </label>
                <input type="file" id="vaccination" accept=".jpg,.jpeg,.png,.pdf" name="vaccination" {...bindings["vaccination"]} />
              </div>
              <div className="input-group">
                <label htmlFor="photo">
                  Pet Photo
                </label>
                <input type="file" id="photo" accept="image/*" name="photo" {...bindings["photo"]} />
              </div>
              <div className="input-group">
                <label htmlFor="notes">
                  Medical Notes
                </label>
                <textarea id="notes" rows="5" placeholder="Allergies, medications, special instructions..." name="notes" {...bindings["notes"]} />
              </div>
              <div className="panel-buttons">
                <Link to="/customer/dashboard-dev.html" className="outline-btn">
                   Cancel 
                </Link>
                <button type="submit" className="main-btn">
                  Save Pet
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </PageDocument>
  )
}
