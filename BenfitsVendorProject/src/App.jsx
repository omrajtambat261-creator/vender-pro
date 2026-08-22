import React, { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";
import {
  authApi, vendorApi, customerApi, categoryApi, productApi, inquiryApi
} from "./api";
import { getSession, login, logout } from "./auth";

const statusClass = (s) => ({
  PENDING: "warning", APPROVED: "success", REJECTED: "danger",
  SELECTED: "success", NOT_SELECTED: "danger", OFFLINE_ROUND: "info",
  INTERVIEW: "info", COMPLETED: "primary"
}[s] || "secondary");

const safe = (v, fallback = "—") => v === null || v === undefined || v === "" ? fallback : v;

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

function Layout() {
  const [session, setSession] = useState(getSession());
  const nav = useNavigate();

  useEffect(() => {
    const sync = () => setSession(getSession());
    window.addEventListener("sessionchange", sync);
    return () => window.removeEventListener("sessionchange", sync);
  }, []);

  const signout = () => {
    logout();
    setSession(null);
    nav("/");
  };

  return (
    <div className="app-shell">
      <nav className="navbar navbar-expand-lg navbar-dark brand-nav sticky-top">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <span className="brand-mark">B</span>
            <span>Benefit Business Solutions</span>
          </Link>
          <div className="d-flex align-items-center gap-3">

  <Link
    className="nav-project-link"
    to="/projects"
  >
    Projects
  </Link>

  {session ? (
    <>
      <span className="session-pill">
        {safe(session.name)} · {session.role}
      </span>

      <button
        className="btn btn-light btn-sm"
        onClick={signout}
      >
        Sign out
      </button>
    </>
  ) : (
    <>
      <Link
        className="nav-project-link"
        to="/login"
      >
        Sign in
      </Link>

      <Link
        className="btn btn-light btn-sm"
        to="/customer/register"
      >
        Join
      </Link>
    </>
  )}

</div>
        </div>
      </nav>

      <main className="page-main">
        <Routes>
  <Route path="/" element={<Home />} />

  {/* Public project pages */}
  <Route path="/projects" element={<Projects />} />
  <Route path="/projects/:id" element={<ProjectDetails />} />

  <Route path="/login" element={<Login />} />
  <Route path="/vendor/register" element={<VendorRegister />} />
  <Route path="/customer/register" element={<CustomerRegister />} />
  <Route path="/vendor/dashboard" element={<VendorDashboard />} />
  <Route path="/customer/dashboard" element={<CustomerDashboard />} />
  <Route path="/admin" element={<AdminDashboard />} />
  <Route path="/admin/customers" element={<AdminCustomers />} />
  <Route path="/admin/categories" element={<AdminCategories />} />
  <Route path="/admin/products" element={<AdminProducts />} />

  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>
      </main>

      <footer className="footer">
        <div className="container d-flex justify-content-between flex-wrap gap-2">
          <span>© {new Date().getFullYear()} Benefit Business Solutions Pvt. Ltd.</span>
          <span>Vendor & Business Management Portal</span>
        </div>
      </footer>
    </div>
  );
}

function Home() {
  const [vendors, setVendors] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const [vendorResponse, projectResponse] = await Promise.all([
          vendorApi.approved(),
          productApi.public()
        ]);

        if (!active) return;

        setVendors(
          Array.isArray(vendorResponse.data)
            ? vendorResponse.data
            : []
        );

        setProjects(
          Array.isArray(projectResponse.data)
            ? projectResponse.data
            : []
        );

      } catch (error) {
        console.error("Could not load homepage data:", error);

        if (active) {
          setVendors([]);
          setProjects([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      active = false;
    };
  }, []);

  const featuredProjects = projects.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container py-5">
          <div className="hero-grid">

            <div>
              <span className="eyebrow">
                BENEFIT BUSINESS SOLUTIONS
              </span>

              <h1>
                We don't just hire developers.
                <br />
                <span>We build real software.</span>
              </h1>

              <p>
                Explore websites and software solutions developed
                by our team. See our technologies, project journey,
                capabilities and published work.
              </p>

              <div className="d-flex gap-2 flex-wrap mt-4">

                <Link
                  className="btn btn-light btn-lg"
                  to="/projects"
                >
                  Explore Our Projects
                </Link>

                <Link
                  className="btn btn-outline-light btn-lg"
                  to="/customer/register"
                >
                  Join Us
                </Link>

              </div>
            </div>

            <div className="hero-panel">

              <div className="hero-stat">
                <strong>{projects.length}</strong>
                <span>Projects built</span>
              </div>

              <div className="hero-stat">
                <strong>{vendors.length}</strong>
                <span>Approved partners</span>
              </div>

              <div className="hero-stat">
                <strong>100%</strong>
                <span>Real development work</span>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* PROJECT SHOWCASE */}
      <section className="container py-5">

        <div className="section-head">

          <div>
            <span className="eyebrow dark">
              OUR WORK
            </span>

            <h2>
              Projects we've built
            </h2>

            <p>
              See how our developers turn requirements into
              working software.
            </p>
          </div>

          <Link
            to="/projects"
            className="btn btn-outline-primary"
          >
            View all projects
          </Link>

        </div>


        {loading ? (
          <Spinner />
        ) : featuredProjects.length === 0 ? (

          <Empty
            text="No published projects are available yet."
          />

        ) : (

          <div className="row g-4">

            {featuredProjects.map(project => (

              <ProjectCard
                key={project.id}
                project={project}
              />

            ))}

          </div>

        )}

      </section>


      {/* DEVELOPMENT PROCESS */}
      <section className="process-section">
        <div className="container py-5">

          <div className="text-center mb-5">

            <span className="eyebrow dark">
              HOW WE WORK
            </span>

            <h2>
              From idea to published software
            </h2>

            <p className="text-muted">
              Our projects follow a complete software development
              lifecycle.
            </p>

          </div>

          <div className="row g-4">

            <ProcessStep
              number="01"
              icon="bi-lightbulb"
              title="Requirement"
              text="Understand the business problem and project requirements."
            />

            <ProcessStep
              number="02"
              icon="bi-palette"
              title="Design"
              text="Create the user experience and technical architecture."
            />

            <ProcessStep
              number="03"
              icon="bi-code-slash"
              title="Development"
              text="Build frontend, backend, database and integrations."
            />

            <ProcessStep
              number="04"
              icon="bi-bug"
              title="Testing"
              text="Test functionality, security, performance and usability."
            />

            <ProcessStep
              number="05"
              icon="bi-cloud-arrow-up"
              title="Deployment"
              text="Deploy the completed application to a production environment."
            />

            <ProcessStep
              number="06"
              icon="bi-globe2"
              title="Published"
              text="Make the completed project available to real users."
            />

          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="cta-section">

        <div className="container py-5 text-center">

          <span className="eyebrow">
            JOIN BENEFIT
          </span>

          <h2>
            Want to build projects like these?
          </h2>

          <p>
            Join our ecosystem and become part of real software
            development projects.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">

            <Link
              to="/customer/register"
              className="btn btn-light btn-lg"
            >
              Join as Customer
            </Link>

            <Link
              to="/vendor/register"
              className="btn btn-outline-light btn-lg"
            >
              Join as Vendor
            </Link>

          </div>

        </div>

      </section>
    </>
  );
}

function ProjectCard({ project }) {

  return (
    <div className="col-md-6 col-xl-4">

      <div className="project-card h-100">

        <div className="project-image-wrapper">

          {project.imageUrl ? (

            <img
              src={project.imageUrl}
              alt={project.name}
              className="project-image"
            />

          ) : (

            <div className="project-placeholder">
              <i className="bi bi-window-stack"></i>
            </div>

          )}

          <span
            className={`project-status ${
              project.status === "PUBLISHED"
                ? "published"
                : ""
            }`}
          >
            {safe(project.status, "COMPLETED")}
          </span>

        </div>


        <div className="project-card-body">

          <div className="project-category">
            {safe(
              project.category?.name,
              "Software Project"
            )}
          </div>

          <h3>
            {safe(project.name)}
          </h3>

          <p>
            {safe(
              project.description,
              "A software solution developed by our team."
            )}
          </p>


          {project.technologies && (

            <div className="technology-list">

              {project.technologies
                .split(",")
                .slice(0, 5)
                .map((tech, index) => (

                  <span
                    className="technology-tag"
                    key={index}
                  >
                    {tech.trim()}
                  </span>

                ))}

            </div>

          )}


          <div className="project-meta">

            <span>
              <i className="bi bi-clock"></i>

              {safe(
                project.duration,
                "Duration not specified"
              )}

            </span>

            <span>
              <i className="bi bi-code-square"></i>

              {safe(
                project.projectType,
                "Web Application"
              )}

            </span>

          </div>


          <div className="project-actions">

            <Link
              to={`/projects/${project.id}`}
              className="btn btn-primary"
            >
              View Project
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

            {project.liveUrl && (

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary"
              >
                Live
                <i className="bi bi-box-arrow-up-right ms-2"></i>
              </a>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

function Projects() {

  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    let active = true;

    const load = async () => {

      try {

        const [projectResponse, categoryResponse] =
          await Promise.all([
            productApi.public(),
            categoryApi.all()
          ]);

        if (!active) return;

        setProjects(
          Array.isArray(projectResponse.data)
            ? projectResponse.data
            : []
        );

        setCategories(
          Array.isArray(categoryResponse.data)
            ? categoryResponse.data
            : []
        );

      } catch (error) {

        console.error(
          "Could not load projects:",
          error
        );

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    };

    load();

    return () => {
      active = false;
    };

  }, []);


  const filteredProjects = useMemo(() => {

    const query = search
      .trim()
      .toLowerCase();

    return projects.filter(project => {

      const matchesSearch =
        !query ||
        [
          project.name,
          project.description,
          project.technologies,
          project.projectType,
          project.category?.name
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query);


      const matchesCategory =
        selectedCategory === "ALL" ||
        String(project.category?.id) ===
          String(selectedCategory);


      return matchesSearch && matchesCategory;

    });

  }, [
    projects,
    search,
    selectedCategory
  ]);


  return (

    <div className="container py-5">

      <div className="project-page-header">

        <span className="eyebrow dark">
          OUR WORK
        </span>

        <h1>
          Software Projects
        </h1>

        <p>
          Explore websites and software applications
          developed by our team.
        </p>

      </div>


      <div className="project-filter-bar">

        <div className="search-wrapper">

          <i className="bi bi-search"></i>

          <input
            className="form-control"
            placeholder="Search projects, technologies..."
            value={search}
            onChange={e =>
              setSearch(e.target.value)
            }
          />

        </div>


        <select
          className="form-select category-filter"
          value={selectedCategory}
          onChange={e =>
            setSelectedCategory(e.target.value)
          }
        >

          <option value="ALL">
            All Categories
          </option>

          {categories.map(category => (

            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>

          ))}

        </select>

      </div>


      <div className="mb-4 text-muted">
        Showing{" "}
        <strong>
          {filteredProjects.length}
        </strong>{" "}
        project
        {filteredProjects.length !== 1 ? "s" : ""}
      </div>


      {loading ? (

        <Spinner />

      ) : filteredProjects.length === 0 ? (

        <Empty
          text="No projects match your search."
        />

      ) : (

        <div className="row g-4">

          {filteredProjects.map(project => (

            <ProjectCard
              key={project.id}
              project={project}
            />

          ))}

        </div>

      )}

    </div>

  );
}

function ProjectDetails() {

  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {

    let active = true;

    const load = async () => {

      try {

        const response =
          await productApi.get(id);

        if (active) {
          setProject(response.data);
        }

      } catch (err) {

        if (active) {
          setError(
            "Project could not be found."
          );
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    };

    load();

    return () => {
      active = false;
    };

  }, [id]);


  if (loading) {
    return <Spinner />;
  }


  if (error || !project) {

    return (

      <div className="container py-5">

        <div className="alert alert-danger">
          {error || "Project not found."}
        </div>

        <Link
          to="/projects"
          className="btn btn-primary"
        >
          Back to Projects
        </Link>

      </div>

    );

  }


  const technologies =
    project.technologies
      ? project.technologies
          .split(",")
          .map(x => x.trim())
          .filter(Boolean)
      : [];


  return (

    <div className="container py-5">

      <Link
        to="/projects"
        className="project-back"
      >
        <i className="bi bi-arrow-left"></i>
        Back to projects
      </Link>


      <div className="project-detail-card mt-4">

        <div className="project-detail-image">

          {project.imageUrl ? (

            <img
              src={project.imageUrl}
              alt={project.name}
            />

          ) : (

            <div className="project-placeholder large">
              <i className="bi bi-window-stack"></i>
            </div>

          )}

        </div>


        <div className="project-detail-content">

          <span className="project-category">
            {safe(
              project.category?.name,
              "Software Project"
            )}
          </span>


          <h1>
            {safe(project.name)}
          </h1>


          <p className="project-detail-description">
            {safe(project.description)}
          </p>


          <div className="detail-status">

            <span className="badge text-bg-primary">
              {safe(project.status, "COMPLETED")}
            </span>

          </div>


          <div className="project-details-grid">

            <div>
              <span>Project Type</span>
              <strong>
                {safe(
                  project.projectType,
                  "Web Application"
                )}
              </strong>
            </div>


            <div>
              <span>Development Duration</span>
              <strong>
                {safe(
                  project.duration,
                  "Not specified"
                )}
              </strong>
            </div>


            <div>
              <span>Category</span>
              <strong>
                {safe(
                  project.category?.name,
                  "Software"
                )}
              </strong>
            </div>


            <div>
              <span>Developed By</span>
              <strong>
                {safe(
                  project.vendor?.companyName,
                  "Benefit Business Solutions"
                )}
              </strong>
            </div>

          </div>


          {technologies.length > 0 && (

            <div className="mt-4">

              <h3>
                Technologies Used
              </h3>

              <div className="technology-list large">

                {technologies.map(
                  (technology, index) => (

                    <span
                      className="technology-tag"
                      key={index}
                    >
                      {technology}
                    </span>

                  )
                )}

              </div>

            </div>

          )}


          <div className="project-detail-actions">

            {project.liveUrl && (

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-lg"
              >
                <i className="bi bi-globe2 me-2"></i>
                Visit Live Website
              </a>

            )}


            {project.githubUrl && (

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark btn-lg"
              >
                <i className="bi bi-github me-2"></i>
                View Source
              </a>

            )}

          </div>

        </div>

      </div>


      {/* PROJECT DEVELOPMENT JOURNEY */}

      <section className="development-journey mt-5">

        <div className="text-center mb-5">

          <span className="eyebrow dark">
            PROJECT JOURNEY
          </span>

          <h2>
            How this project was developed
          </h2>

        </div>


        <div className="row g-4">

          <ProcessStep
            number="01"
            icon="bi-lightbulb"
            title="Requirement"
            text="Business requirements and project objectives were identified."
          />

          <ProcessStep
            number="02"
            icon="bi-palette"
            title="Design"
            text="The interface and application architecture were planned."
          />

          <ProcessStep
            number="03"
            icon="bi-code-slash"
            title="Development"
            text="Frontend, backend and database functionality were implemented."
          />

          <ProcessStep
            number="04"
            icon="bi-bug"
            title="Testing"
            text="Features were tested and issues were resolved."
          />

          <ProcessStep
            number="05"
            icon="bi-cloud-arrow-up"
            title="Deployment"
            text="The completed application was deployed."
          />

          <ProcessStep
            number="06"
            icon="bi-globe2"
            title="Published"
            text="The project is now available for users."
          />

        </div>

      </section>

    </div>

  );
}

function Login() {
  const [role, setRole] = useState("VENDOR");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const response = await authApi.login({ role, email, password });
      const data = response.data;

      login({
        id: data.id,
        role: data.role,
        name: data.name,
        email: data.email,
      }, data.token);

      window.dispatchEvent(new Event("sessionchange"));

      if (data.role === "ADMIN") nav("/admin");
      else if (data.role === "VENDOR") nav("/vendor/dashboard");
      else nav("/customer/dashboard");
    } catch (err) {
      const status = err.response?.status;
      const message = err.response?.data?.detail ||
        err.response?.data?.message ||
        (status === 403 ? "Your account is not verified/approved yet." : "Invalid email or password.");
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your Benefit portal workspace.">
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit}>
        <label className="form-label">Account type</label>
        <select className="form-select mb-3" value={role} onChange={e => setRole(e.target.value)}>
          <option value="VENDOR">Vendor</option>
          <option value="CUSTOMER">Customer</option>
          <option value="ADMIN">Administrator</option>
        </select>
        <label className="form-label">Email</label>
        <input className="form-control mb-3" type="email" value={email}
          onChange={e => setEmail(e.target.value)} required />
        <label className="form-label">Password</label>
        <input className="form-control mb-4" type="password" value={password}
          onChange={e => setPassword(e.target.value)} required />
        <button className="btn btn-primary w-100" disabled={busy}>
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <div className="auth-links mt-4">
        <Link to="/vendor/register">Vendor registration</Link>
        <Link to="/customer/register">Customer registration</Link>
      </div>
    </AuthShell>
  );
}

function VendorRegister() {
  const [form, setForm] = useState({
    companyName:"", ownerName:"", email:"", phone:"", address:"",
    city:"", state:"", pincode:"", businessType:"", description:"",
    website:"", password:""
  });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setMsg(""); setError("");
    try {
      const r = await vendorApi.register(form);
      setMsg(`Registration received. Vendor #${r.data.id} is ${r.data.status}. An administrator must approve the account before vendor login is allowed.`);
      setTimeout(() => nav("/login"), 1800);
    } catch (err) {
      setError(err.response?.data?.message || "Vendor registration failed.");
    }
  };

  return <FormPage title="Become a verified vendor"
    subtitle="Complete your company profile. Your account remains pending until an administrator approves it."
    error={error} msg={msg}>
    <form onSubmit={submit} className="row g-3">
      {[
        ["companyName","Company name",true],["ownerName","Owner name",true],
        ["email","Email",true,"email"],["phone","Phone",true],["businessType","Business type",true],
        ["website","Website"],["address","Address"],["city","City"],["state","State"],["pincode","Pincode"]
      ].map(([name, labelText, required, type]) =>
        <div className="col-md-6" key={name}>
          <label className="form-label">{labelText}</label>
          <input className="form-control" name={name} type={type || "text"}
            value={form[name]} onChange={change} required={required} />
        </div>
      )}
      <div className="col-12">
        <label className="form-label">Business description</label>
        <textarea className="form-control" rows="4" name="description" value={form.description} onChange={change} />
      </div>
      <div className="col-md-6">
        <label className="form-label">Password</label>
        <input className="form-control" type="password" name="password" value={form.password} onChange={change} minLength={6} required />
      </div>
      <div className="col-12"><button className="btn btn-primary btn-lg">Submit vendor registration</button></div>
    </form>
  </FormPage>;
}

function CustomerRegister() {
  const [form, setForm] = useState({name:"",email:"",phone:"",password:"",address:"",city:"",state:""});
  const [msg,setMsg] = useState(""); const [error,setError] = useState("");
  const nav = useNavigate();
  const submit = async e => {
    e.preventDefault(); setMsg(""); setError("");
    try {
      const r = await customerApi.register(form);
      setMsg(`Customer account #${r.data.id} created. The supplied backend currently has no customer verification field, so production verification requires a backend change.`);
      setTimeout(() => nav("/login"), 2000);
    } catch(err) { setError(err.response?.data?.message || "Customer registration failed."); }
  };
  return <FormPage title="Create customer account"
    subtitle="Create an account to send work inquiries to approved vendors."
    error={error} msg={msg}>
    <form onSubmit={submit} className="row g-3">
      {["name","email","phone","address","city","state"].map(x =>
        <div className="col-md-6" key={x}>
          <label className="form-label">{x[0].toUpperCase()+x.slice(1)}</label>
          <input className="form-control" name={x} type={x==="email"?"email":"text"}
            value={form[x]} onChange={e=>setForm(f=>({...f,[x]:e.target.value}))}
            required={["name","email"].includes(x)} />
        </div>
      )}
      <div className="col-md-6">
        <label className="form-label">Password</label>
        <input className="form-control" type="password" name="password" minLength={6}
          value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} required />
      </div>
      <div className="col-12"><button className="btn btn-primary btn-lg">Create account</button></div>
    </form>
  </FormPage>;
}

function VendorDashboard() {
  const s = getSession();
  const [vendor,setVendor] = useState(null), [inq,setInq] = useState([]), [loading,setLoading] = useState(true), [error,setError] = useState("");
  useEffect(() => {
    if (!s?.id || s.role !== "VENDOR") return;
    let active = true;
    const load = async () => {
      try {
        const [v,i] = await Promise.all([vendorApi.get(s.id), inquiryApi.vendor(s.id)]);
        if (active) { setVendor(v.data); setInq(i.data || []); }
      } catch(err) {
        if (active) setError(err.response?.data?.message || "Could not load vendor dashboard.");
      } finally { if (active) setLoading(false); }
    };
    load();
    return () => { active = false; };
  }, [s?.id, s?.role]);

  if (!s || s.role !== "VENDOR") return <Navigate to="/login" replace />;

  const updateStatus = async (id,status) => {
    try {
      await inquiryApi.status(id,status);
      const r = await inquiryApi.vendor(s.id);
      setInq(r.data || []);
    } catch(err) { setError(err.response?.data?.message || "Could not update inquiry."); }
  };

  return <DashboardShell title={`Welcome, ${safe(vendor?.ownerName, s.name)}`}
    subtitle={`${safe(vendor?.companyName)} · ${safe(vendor?.businessType)}`}>
    {error && <div className="alert alert-danger">{error}</div>}
    {loading ? <Spinner/> : <>
      <div className="row g-4 mb-4">
        <Stat title="Verification" value={safe(vendor?.status)} icon="bi-shield-check"/>
        <Stat title="Inquiries" value={inq.length} icon="bi-inbox"/>
        <Stat title="Location" value={safe(vendor?.city)} icon="bi-geo-alt"/>
      </div>
      <div className="dashboard-card">
        <div className="card-head"><div><h3>Work inquiries</h3><p>Review incoming opportunities and update their workflow status.</p></div></div>
        {inq.length === 0 ? <Empty text="No inquiries have been received yet."/> :
          <div className="table-responsive"><table className="table align-middle">
            <thead><tr><th>Customer</th><th>Subject</th><th>Message</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>{inq.map(i => <tr key={i.id}>
              <td>{safe(i.customer?.name, `Customer #${i.customer?.id || "—"}`)}</td>
              <td>{safe(i.subject)}</td><td className="message-cell">{safe(i.message)}</td>
              <td><span className={`badge text-bg-${statusClass(i.status)}`}>{safe(i.status)}</span></td>
              <td><select className="form-select form-select-sm status-select" value={i.status || "PENDING"}
                onChange={e=>updateStatus(i.id,e.target.value)}>
                {["PENDING","INTERVIEW","OFFLINE_ROUND","SELECTED","NOT_SELECTED","COMPLETED"].map(x=><option key={x}>{x}</option>)}
              </select></td>
            </tr>)}</tbody>
          </table></div>}
      </div>
      <div className="dashboard-card mt-4">
        <div className="card-head"><h3>Company profile</h3></div>
        <div className="row">
          <Info k="Company" v={vendor?.companyName}/><Info k="Owner" v={vendor?.ownerName}/>
          <Info k="Email" v={vendor?.email}/><Info k="Phone" v={vendor?.phone}/>
          <Info k="Address" v={vendor?.address}/><Info k="Website" v={vendor?.website}/>
          <Info k="Business type" v={vendor?.businessType}/><Info k="Description" v={vendor?.description}/>
        </div>
      </div>
    </>}
  </DashboardShell>;
}

function CustomerDashboard() {
  const s = getSession();
  const [vendors,setVendors] = useState([]), [inq,setInq] = useState([]);
  const [selected,setSelected] = useState(null), [subject,setSubject] = useState(""), [message,setMessage] = useState("");
  const [msg,setMsg] = useState(""), [error,setError] = useState("");
  useEffect(() => {
    if (!s?.id || s.role !== "CUSTOMER") return;
    let active = true;
    const load = async () => {
      try {
        const [v,i] = await Promise.all([vendorApi.approved(), inquiryApi.customer(s.id)]);
        if (active) { setVendors(v.data || []); setInq(i.data || []); }
      } catch(err) {
        if (active) setError(err.response?.data?.message || "Could not load customer dashboard.");
      }
    };
    load();
    return () => { active = false; };
  }, [s?.id, s?.role]);

  if (!s || s.role !== "CUSTOMER") return <Navigate to="/login" replace />;

  const send = async e => {
    e.preventDefault();
    try {
      await inquiryApi.create({subject,message},s.id,selected.id);
      setMsg("Your work inquiry has been submitted.");
      setSubject(""); setMessage(""); setSelected(null);
      const r = await inquiryApi.customer(s.id); setInq(r.data || []);
    } catch(err) { setError(err.response?.data?.message || "Could not submit inquiry."); }
  };

  return <DashboardShell title={`Hello, ${safe(s.name)}`} subtitle="Discover approved vendors and track your work requests.">
    {msg && <div className="alert alert-success">{msg}</div>}
    {error && <div className="alert alert-danger">{error}</div>}
    <div className="row g-4 mb-4">
      <Stat title="Approved vendors" value={vendors.length} icon="bi-building-check"/>
      <Stat title="My inquiries" value={inq.length} icon="bi-send"/>
      <Stat title="Active requests" value={inq.filter(i=>!["COMPLETED","NOT_SELECTED"].includes(i.status)).length} icon="bi-activity"/>
    </div>
    <div className="dashboard-card mb-4">
      <div className="card-head"><div><h3>Find a vendor</h3><p>Only backend-approved vendors are available for new inquiries.</p></div></div>
      <div className="row g-3">{vendors.map(v=>
        <div className="col-md-6 col-xl-4" key={v.id}>
          <div className="vendor-mini">
            <span className="badge text-bg-success">APPROVED</span>
            <h4>{safe(v.companyName)}</h4><p>{safe(v.businessType,"Business service")}</p>
            <div className="small text-muted mb-3"><i className="bi bi-geo-alt"/> {safe(v.city)}</div>
            <button className="btn btn-primary btn-sm" onClick={()=>setSelected(v)}>Send work inquiry</button>
          </div>
        </div>
      )}</div>
    </div>
    <div className="dashboard-card">
      <div className="card-head"><div><h3>My inquiries</h3><p>Follow your application/work request from pending to completion.</p></div></div>
      {inq.length===0 ? <Empty text="You have not sent any work inquiries yet."/> :
        <div className="table-responsive"><table className="table align-middle">
          <thead><tr><th>Vendor</th><th>Subject</th><th>Message</th><th>Status</th><th>Created</th></tr></thead>
          <tbody>{inq.map(i=><tr key={i.id}><td>{safe(i.vendor?.companyName,`Vendor #${i.vendor?.id||"—"}`)}</td><td>{safe(i.subject)}</td><td className="message-cell">{safe(i.message)}</td><td><span className={`badge text-bg-${statusClass(i.status)}`}>{safe(i.status)}</span></td><td>{i.createdAt?new Date(i.createdAt).toLocaleDateString():"—"}</td></tr>)}</tbody>
        </table></div>}
    </div>

    {selected && <Modal title={`Inquiry to ${selected.companyName}`} close={()=>setSelected(null)}>
      <form onSubmit={send}>
        <label className="form-label">Subject</label>
        <input className="form-control mb-3" value={subject} onChange={e=>setSubject(e.target.value)} required />
        <label className="form-label">Work requirement</label>
        <textarea className="form-control mb-3" rows="5" value={message} onChange={e=>setMessage(e.target.value)} required />
        <button className="btn btn-primary me-2">Send inquiry</button>
        <button type="button" className="btn btn-outline-secondary" onClick={()=>setSelected(null)}>Cancel</button>
      </form>
    </Modal>}
  </DashboardShell>;
}

function AdminDashboard() {
  const [vendors,setVendors] = useState([]), [inq,setInq] = useState([]), [tab,setTab] = useState("vendors"), [error,setError] = useState("");
  const load = async () => {
    try {
      const [v,i] = await Promise.all([vendorApi.all(), inquiryApi.all()]);
      setVendors(v.data || []); setInq(i.data || []);
    } catch(err) { setError(err.response?.data?.message || "Could not load admin data."); }
  };
  useEffect(() => { load(); }, []);

  const act = async (id,type) => {
    try {
      if(type==="approve") await vendorApi.approve(id);
      if(type==="reject") await vendorApi.reject(id);
      if(type==="delete" && window.confirm("Delete this vendor permanently?")) await vendorApi.remove(id);
      await load();
    } catch(err) { setError(err.response?.data?.message || "Vendor operation failed."); }
  };
  const updateInquiry = async (id,status) => {
    try { await inquiryApi.status(id,status); await load(); }
    catch(err) { setError(err.response?.data?.message || "Inquiry update failed."); }
  };

  return <DashboardShell title="Administration" subtitle="Control vendor approvals and the inquiry workflow.">
    {error && <div className="alert alert-danger">{error}</div>}
    <div className="admin-nav mb-4">
      <button className={tab==="vendors"?"active":""} onClick={()=>setTab("vendors")}>Vendors</button>
      <button className={tab==="inquiries"?"active":""} onClick={()=>setTab("inquiries")}>Inquiries</button>
      <Link to="/admin/customers">Customers</Link>
      <Link to="/admin/categories">Categories</Link>
      <Link to="/admin/products">Products</Link>
    </div>
    {tab==="vendors" ? <div className="dashboard-card">
      <div className="card-head"><div><h3>Vendor verification</h3><p>Approve or reject vendor registrations.</p></div></div>
      <div className="table-responsive"><table className="table align-middle"><thead><tr><th>Company</th><th>Owner</th><th>Business</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>{vendors.map(v=><tr key={v.id}><td><strong>{safe(v.companyName)}</strong><div className="small text-muted">{safe(v.email)}</div></td><td>{safe(v.ownerName)}</td><td>{safe(v.businessType)}</td><td><span className={`badge text-bg-${statusClass(v.status)}`}>{safe(v.status)}</span></td><td><div className="btn-group btn-group-sm"><button className="btn btn-outline-success" onClick={()=>act(v.id,"approve")}>Approve</button><button className="btn btn-outline-danger" onClick={()=>act(v.id,"reject")}>Reject</button><button className="btn btn-outline-dark" onClick={()=>act(v.id,"delete")}>Delete</button></div></td></tr>)}</tbody>
      </table></div>
    </div> : <div className="dashboard-card">
      <div className="card-head"><div><h3>Inquiry workflow</h3><p>Move requests through interview, offline round, selection and completion.</p></div></div>
      <div className="table-responsive"><table className="table align-middle"><thead><tr><th>Customer</th><th>Vendor</th><th>Subject</th><th>Status</th><th>Change</th></tr></thead>
      <tbody>{inq.map(i=><tr key={i.id}><td>{safe(i.customer?.name,`#${i.customer?.id||"—"}`)}</td><td>{safe(i.vendor?.companyName,`#${i.vendor?.id||"—"}`)}</td><td>{safe(i.subject)}<div className="small text-muted">{safe(i.message)}</div></td><td><span className={`badge text-bg-${statusClass(i.status)}`}>{safe(i.status)}</span></td><td><select className="form-select form-select-sm status-select" value={i.status} onChange={e=>updateInquiry(i.id,e.target.value)}>{["PENDING","INTERVIEW","OFFLINE_ROUND","SELECTED","NOT_SELECTED","COMPLETED"].map(x=><option key={x}>{x}</option>)}</select></td></tr>)}</tbody></table></div>
    </div>}
  </DashboardShell>;
}

function AdminCustomers() {
  const [items,setItems]=useState([]), [error,setError]=useState("");
  const load=async()=>{try{const r=await customerApi.all();setItems(r.data||[])}catch(e){setError("Could not load customers.")}};
  useEffect(()=>{load()},[]);
  const remove=async id=>{if(!confirm("Delete this customer?"))return;try{await customerApi.remove(id);load()}catch(e){setError("Could not delete customer.")}};
  return <DashboardShell title="Customers" subtitle="View and manage customer accounts.">
    {error&&<div className="alert alert-danger">{error}</div>}
    <div className="dashboard-card"><div className="table-responsive"><table className="table"><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Location</th><th></th></tr></thead><tbody>{items.map(c=><tr key={c.id}><td>#{c.id}</td><td>{safe(c.name)}</td><td>{safe(c.email)}</td><td>{safe(c.phone)}</td><td>{[c.city,c.state].filter(Boolean).join(", ")||"—"}</td><td><button className="btn btn-sm btn-outline-danger" onClick={()=>remove(c.id)}>Delete</button></td></tr>)}</tbody></table></div></div>
  </DashboardShell>;
}

function AdminCategories() {
  const [items,setItems]=useState([]), [name,setName]=useState(""), [description,setDescription]=useState(""), [error,setError]=useState("");
  const load=async()=>{try{const r=await categoryApi.all();setItems(r.data||[])}catch(e){setError("Could not load categories.")}};
  useEffect(()=>{load()},[]);
  const create=async e=>{e.preventDefault();try{await categoryApi.create({name,description});setName("");setDescription("");load()}catch(e){setError(e.response?.data?.message||"Could not create category.")}};
  const remove=async id=>{if(!confirm("Delete category?"))return;try{await categoryApi.remove(id);load()}catch(e){setError("Could not delete category.")}};
  return <DashboardShell title="Categories" subtitle="Maintain product categories.">
    {error&&<div className="alert alert-danger">{error}</div>}
    <div className="dashboard-card mb-4"><form className="row g-3" onSubmit={create}><div className="col-md-4"><input className="form-control" placeholder="Category name" value={name} onChange={e=>setName(e.target.value)} required/></div><div className="col-md-6"><input className="form-control" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}/></div><div className="col-md-2"><button className="btn btn-primary w-100">Add</button></div></form></div>
    <div className="dashboard-card"><div className="table-responsive"><table className="table"><thead><tr><th>ID</th><th>Name</th><th>Description</th><th></th></tr></thead><tbody>{items.map(c=><tr key={c.id}><td>#{c.id}</td><td>{c.name}</td><td>{safe(c.description)}</td><td><button className="btn btn-sm btn-outline-danger" onClick={()=>remove(c.id)}>Delete</button></td></tr>)}</tbody></table></div></div>
  </DashboardShell>;
}

function AdminProducts() {

  const [items, setItems] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [cats, setCats] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    imageUrl: "",
    technologies: "",
    projectType: "",
    duration: "",
    status: "PUBLISHED",
    liveUrl: "",
    githubUrl: "",
    available: true,
    vendorId: "",
    categoryId: ""
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");


  const load = async () => {

    try {

      const [p, v, c] = await Promise.all([
        productApi.all(),
        vendorApi.all(),
        categoryApi.all()
      ]);

      setItems(p.data || []);
      setVendors(v.data || []);
      setCats(c.data || []);

    } catch (e) {

      setError(
        "Could not load projects, vendors or categories."
      );

    }

  };


  useEffect(() => {
    load();
  }, []);


  const change = (e) => {

    const {
      name,
      value,
      type,
      checked
    } = e.target;

    setForm(f => ({
      ...f,
      [name]: type === "checkbox"
        ? checked
        : value
    }));

  };


  const create = async (e) => {

    e.preventDefault();

    setError("");
    setMessage("");

    try {

      const {
        vendorId,
        categoryId,
        ...data
      } = form;


      await productApi.create(
        data,
        vendorId,
        categoryId
      );


      setForm({
        name: "",
        description: "",
        imageUrl: "",
        technologies: "",
        projectType: "",
        duration: "",
        status: "PUBLISHED",
        liveUrl: "",
        githubUrl: "",
        available: true,
        vendorId: "",
        categoryId: ""
      });


      setMessage(
        "Project published successfully."
      );

      load();

    } catch (e) {

      setError(
        e.response?.data?.message ||
        "Could not create project."
      );

    }

  };


  const remove = async (id) => {

    if (!confirm("Delete this project?")) {
      return;
    }

    try {

      await productApi.remove(id);

      load();

    } catch (e) {

      setError(
        "Could not delete project."
      );

    }

  };


  return (

    <DashboardShell
      title="Project Showcase"
      subtitle="Add and manage the software projects displayed on your public website."
    >

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {message && (
        <div className="alert alert-success">
          {message}
        </div>
      )}


      {/* CREATE PROJECT */}

      <div className="dashboard-card mb-4">

        <div className="card-head">

          <div>

            <h3>
              Add Software Project
            </h3>

            <p>
              This project can be displayed publicly
              on your website.
            </p>

          </div>

        </div>


        <form
          className="row g-3 p-4"
          onSubmit={create}
        >

          <div className="col-md-6">

            <label className="form-label">
              Project Name
            </label>

            <input
              className="form-control"
              name="name"
              placeholder="Vendor Management System"
              value={form.name}
              onChange={change}
              required
            />

          </div>


          <div className="col-md-6">

            <label className="form-label">
              Project Type
            </label>

            <input
              className="form-control"
              name="projectType"
              placeholder="Web Application"
              value={form.projectType}
              onChange={change}
            />

          </div>


          <div className="col-12">

            <label className="form-label">
              Project Description
            </label>

            <textarea
              className="form-control"
              name="description"
              rows="4"
              placeholder="Describe what this software does..."
              value={form.description}
              onChange={change}
            />

          </div>


          <div className="col-md-6">

            <label className="form-label">
              Technologies
            </label>

            <input
              className="form-control"
              name="technologies"
              placeholder="React.js, Spring Boot, MySQL, JWT"
              value={form.technologies}
              onChange={change}
            />

            <small className="text-muted">
              Separate technologies with commas.
            </small>

          </div>


          <div className="col-md-3">

            <label className="form-label">
              Development Duration
            </label>

            <input
              className="form-control"
              name="duration"
              placeholder="3 Months"
              value={form.duration}
              onChange={change}
            />

          </div>


          <div className="col-md-3">

            <label className="form-label">
              Status
            </label>

            <select
              className="form-select"
              name="status"
              value={form.status}
              onChange={change}
            >

              <option value="PUBLISHED">
                Published
              </option>

              <option value="COMPLETED">
                Completed
              </option>

              <option value="IN_PROGRESS">
                In Progress
              </option>

              <option value="DRAFT">
                Draft
              </option>

            </select>

          </div>


          <div className="col-md-6">

            <label className="form-label">
              Screenshot URL
            </label>

            <input
              className="form-control"
              name="imageUrl"
              placeholder="https://..."
              value={form.imageUrl}
              onChange={change}
            />

          </div>


          <div className="col-md-6">

            <label className="form-label">
              Live Website URL
            </label>

            <input
              className="form-control"
              name="liveUrl"
              placeholder="https://yourproject.com"
              value={form.liveUrl}
              onChange={change}
            />

          </div>


          <div className="col-md-6">

            <label className="form-label">
              GitHub URL
            </label>

            <input
              className="form-control"
              name="githubUrl"
              placeholder="https://github.com/..."
              value={form.githubUrl}
              onChange={change}
            />

          </div>


          <div className="col-md-3">

            <label className="form-label">
              Vendor / Company
            </label>

            <select
              className="form-select"
              name="vendorId"
              value={form.vendorId}
              onChange={change}
              required
            >

              <option value="">
                Select vendor
              </option>

              {vendors.map(v => (

                <option
                  key={v.id}
                  value={v.id}
                >
                  {v.companyName}
                </option>

              ))}

            </select>

          </div>


          <div className="col-md-3">

            <label className="form-label">
              Category
            </label>

            <select
              className="form-select"
              name="categoryId"
              value={form.categoryId}
              onChange={change}
              required
            >

              <option value="">
                Select category
              </option>

              {cats.map(c => (

                <option
                  key={c.id}
                  value={c.id}
                >
                  {c.name}
                </option>

              ))}

            </select>

          </div>


          <div className="col-12">

            <div className="form-check">

              <input
                className="form-check-input"
                type="checkbox"
                name="available"
                checked={form.available}
                onChange={change}
                id="projectPublic"
              />

              <label
                className="form-check-label"
                htmlFor="projectPublic"
              >
                Display this project publicly
              </label>

            </div>

          </div>


          <div className="col-12">

            <button
              className="btn btn-primary btn-lg"
              type="submit"
            >
              <i className="bi bi-plus-circle me-2"></i>
              Publish Project
            </button>

          </div>

        </form>

      </div>


      {/* PROJECT LIST */}

      <div className="dashboard-card">

        <div className="card-head">

          <div>

            <h3>
              Published Projects
            </h3>

            <p>
              Projects currently stored in your system.
            </p>

          </div>

        </div>


        <div className="table-responsive">

          <table className="table align-middle">

            <thead>

              <tr>

                <th>Project</th>
                <th>Technology</th>
                <th>Category</th>
                <th>Status</th>
                <th>Public</th>
                <th>Action</th>

              </tr>

            </thead>


            <tbody>

              {items.map(project => (

                <tr key={project.id}>

                  <td>

                    <strong>
                      {project.name}
                    </strong>

                    <div className="small text-muted">
                      {safe(project.projectType)}
                    </div>

                  </td>


                  <td>
                    {safe(project.technologies)}
                  </td>


                  <td>
                    {safe(
                      project.category?.name
                    )}
                  </td>


                  <td>

                    <span className="badge text-bg-primary">
                      {safe(project.status)}
                    </span>

                  </td>


                  <td>

                    {project.available ? (
                      <span className="badge text-bg-success">
                        Public
                      </span>
                    ) : (
                      <span className="badge text-bg-secondary">
                        Hidden
                      </span>
                    )}

                  </td>


                  <td>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() =>
                        remove(project.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </DashboardShell>

  );
}

function ProcessStep({
  number,
  icon,
  title,
  text
}) {

  return (

    <div className="col-md-6 col-lg-4">

      <div className="process-card h-100">

        <div className="process-number">
          {number}
        </div>

        <div className="process-icon">

          <i className={`bi ${icon}`}></i>

        </div>

        <h3>
          {title}
        </h3>

        <p>
          {text}
        </p>

      </div>

    </div>

  );
}

function AuthShell({title,subtitle,children}) {
  return <div className="container py-5"><div className="auth-card"><div className="auth-top"><span className="brand-mark large">B</span><span className="eyebrow">SECURE PORTAL</span><h1>{title}</h1><p>{subtitle}</p></div><div className="auth-body">{children}</div></div></div>;
}

function FormPage({title,subtitle,msg,error,children}) {
  return <div className="container py-5"><div className="form-card"><div className="form-intro"><span className="eyebrow dark">BENEFIT PORTAL</span><h1>{title}</h1><p>{subtitle}</p></div><div className="p-4 p-md-5">{msg&&<div className="alert alert-success">{msg}</div>}{error&&<div className="alert alert-danger">{error}</div>}{children}</div></div></div>;
}

function DashboardShell({title,subtitle,children}) {
  const s=getSession();
  return <div className="container py-5"><div className="dashboard-title"><span className="eyebrow dark">WORKSPACE</span><h1>{title}</h1><p>{subtitle}</p></div>{children}</div>;
}
function Stat({title,value,icon}) { return <div className="col-md-4"><div className="stat-card"><i className={`bi ${icon}`}/><span>{title}</span><strong>{value ?? "—"}</strong></div></div>; }
function Info({k,v}) { return <div className="col-md-6 mb-4"><div className="info-label">{k}</div><div className="fw-semibold">{safe(v)}</div></div>; }
function Empty({text}) { return <div className="empty-state"><i className="bi bi-inbox"/><p>{text}</p></div>; }
function Spinner() { return <div className="loading"><div className="spinner-border text-primary"/><span>Loading...</span></div>; }
function Modal({title,close,children}) { return <div className="modal-backdrop-custom"><div className="modal-card"><div className="d-flex justify-content-between align-items-center mb-4"><h3 className="mb-0">{title}</h3><button className="btn-close" onClick={close}/></div>{children}</div></div>; }

export default App;
