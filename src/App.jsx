import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Tags,
  Map,
  GitBranch,
  Info,
  TrendingUp,
  IndianRupee,
  Boxes,
  Menu,
  X,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [productSales, setProductSales] = useState([]);
  const [categorySales, setCategorySales] = useState([]);

  /* =====================================================
     SAMPLE DATA
     ===================================================== */

  const monthlySales = [
    { month: "Jan", sales: 18 },
    { month: "Feb", sales: 22 },
    { month: "Mar", sales: 25 },
    { month: "Apr", sales: 21 },
    { month: "May", sales: 28 },
    { month: "Jun", sales: 32 },
    { month: "Jul", sales: 30 },
    { month: "Aug", sales: 35 },
    { month: "Sep", sales: 38 },
    { month: "Oct", sales: 42 },
    { month: "Nov", sales: 46 },
    { month: "Dec", sales: 50 },
  ];

  const citySales = [
    { city: "Guntur", sales: 42 },
    { city: "Vijayawada", sales: 38 },
    { city: "Visakhapatnam", sales: 35 },
    { city: "Hyderabad", sales: 31 },
    { city: "Bengaluru", sales: 28 },
    { city: "Chennai", sales: 24 },
    { city: "Pune", sales: 21 },
    { city: "Mumbai", sales: 19 },
    { city: "Delhi", sales: 17 },
    { city: "Kolkata", sales: 15 },
  ];

  const COLORS = [
    "#6366f1",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#06b6d4",
    "#8b5cf6",
  ];

  /* =====================================================
     LOAD MAPREDUCE RESULTS
     ===================================================== */

  useEffect(() => {
    Promise.all([
      fetch("/product_sales_results.json").then((response) => {
        if (!response.ok) {
          throw new Error("Could not load product sales results");
        }

        return response.json();
      }),

      fetch("/category_sales_results.json").then((response) => {
        if (!response.ok) {
          throw new Error("Could not load category sales results");
        }

        return response.json();
      }),
    ])
      .then(([products, categories]) => {
        setProductSales(products);

        const totalCategorySales = categories.reduce(
          (sum, item) => sum + Number(item.sales),
          0
        );

        const categoriesWithPercentage = categories.map((item) => ({
          ...item,
          value:
            totalCategorySales > 0
              ? (Number(item.sales) / totalCategorySales) * 100
              : 0,
        }));

        setCategorySales(categoriesWithPercentage);
      })
      .catch((error) => {
        console.error("Error loading MapReduce results:", error);
      });
  }, []);

  /* =====================================================
     CALCULATIONS
     ===================================================== */

  const totalRevenue = productSales.reduce(
    (sum, product) => sum + Number(product.sales),
    0
  );

  /* =====================================================
     LARGE CURRENCY FORMAT
     ===================================================== */

  const formatCurrency = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(2)} Cr`;
    }

    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(2)} L`;
    }

    return `₹${new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(value)}`;
  };

  /* =====================================================
     MENU
     ===================================================== */

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={19} />,
    },
    {
      name: "Sales Analytics",
      icon: <TrendingUp size={19} />,
    },
    {
      name: "Products",
      icon: <Package size={19} />,
    },
    {
      name: "Categories",
      icon: <Tags size={19} />,
    },
    {
      name: "Cities",
      icon: <Map size={19} />,
    },
    {
      name: "MapReduce",
      icon: <GitBranch size={19} />,
    },
    {
      name: "About",
      icon: <Info size={19} />,
    },
  ];

  const handlePageChange = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  /* =====================================================
     DASHBOARD
     ===================================================== */

  const Dashboard = () => (
    <>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>

          <p>
            E-Commerce Sales Data Analysis using Big Data &amp;
            MapReduce
          </p>
        </div>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="stats-grid">
        {/* TOTAL REVENUE */}

        <div className="stat-card">
          <div className="stat-icon blue">
            <IndianRupee size={23} />
          </div>

          <div>
            <span>Total Revenue</span>

            <h2>
              {productSales.length === 0
                ? "Loading..."
                : formatCurrency(totalRevenue)}
            </h2>

            <small className="positive">
              <TrendingUp size={13} />
              MapReduce Result
            </small>
          </div>
        </div>

        {/* TOTAL ORDERS */}

        <div className="stat-card">
          <div className="stat-icon green">
            <ShoppingCart size={23} />
          </div>

          <div>
            <span>Total Orders</span>

            <h2>10,000</h2>

            <small className="positive">
              <TrendingUp size={13} />
              Dataset Records
            </small>
          </div>
        </div>

        {/* PRODUCTS */}

        <div className="stat-card">
          <div className="stat-icon orange">
            <Boxes size={23} />
          </div>

          <div>
            <span>Products</span>

            <h2>
              {productSales.length || "Loading..."}
            </h2>

            <small>Unique Products</small>
          </div>
        </div>

        {/* CATEGORIES */}

        <div className="stat-card">
          <div className="stat-icon purple">
            <Tags size={23} />
          </div>

          <div>
            <span>Categories</span>

            <h2>
              {categorySales.length || "Loading..."}
            </h2>

            <small>MapReduce Categories</small>
          </div>
        </div>
      </div>

      {/* ================= CHARTS ================= */}

      <div className="charts-grid">
        {/* MONTHLY SALES */}

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>Monthly Sales Trend</h3>

              <p>
                Sales performance throughout the year
              </p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlySales}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="sales"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* CATEGORY SALES */}

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>Sales by Category</h3>

              <p>
                Calculated using MapReduce
              </p>
            </div>
          </div>

          {categorySales.length === 0 ? (
            <div className="loading-message">
              Loading MapReduce category results...
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <PieChart>
                <Pie
                  data={categorySales}
                  dataKey="value"
                  nameKey="category"
                  cx="50%"
                  cy="45%"
                  outerRadius={95}
                  innerRadius={55}
                  paddingAngle={3}
                >
                  {categorySales.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        COLORS[index % COLORS.length]
                      }
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(2)}%`,
                    "Sales",
                  ]}
                />

                <Legend
                   verticalAlign="bottom"
  align="center"
  height={55}
  iconType="circle"
  wrapperStyle={{
    fontSize: "12px",
    lineHeight: "20px",
    paddingTop: "10px",
  }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* ================= CITY SALES ================= */}

      <div className="chart-card full-width">
        <div className="chart-header">
          <div>
            <h3>Sales by City</h3>

            <p>Regional sales performance</p>
          </div>
        </div>

        <ResponsiveContainer
          width="100%"
          height={320}
        >
          <BarChart data={citySales}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="city" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="sales"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ================= BOTTOM ================= */}

      <div className="bottom-grid">
        {/* TOP PRODUCTS */}

        <div className="panel-card">
          <div className="panel-header">
            <div>
              <h3>Top Products</h3>

              <p>
                Based on MapReduce sales calculation
              </p>
            </div>
          </div>

          {productSales.length === 0 ? (
            <p className="loading-text">
              Loading MapReduce results...
            </p>
          ) : (
            <div className="product-list">
              {productSales
                .slice(0, 5)
                .map((product, index) => (
                  <div
                    className="product-row"
                    key={product.product}
                  >
                    <div className="rank">
                      {index + 1}
                    </div>

                    <div className="product-info">
                      <strong>
                        {product.product}
                      </strong>

                      <span>
                        MapReduce calculated
                      </span>
                    </div>

                    <strong className="product-sales">
                      ₹
                      {(
                        Number(product.sales) /
                        100000
                      ).toFixed(2)}
                      L
                    </strong>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* MAPREDUCE PIPELINE */}

        <div className="panel-card">
          <div className="panel-header">
            <div>
              <h3>MapReduce Pipeline</h3>

              <p>Data processing workflow</p>
            </div>
          </div>

          <div className="pipeline">
            <div className="pipeline-step">
              <div className="pipeline-number">
                1
              </div>

              <div>
                <strong>Input Dataset</strong>

                <span>
                  10,000 e-commerce records
                </span>
              </div>
            </div>

            <div className="pipeline-line"></div>

            <div className="pipeline-step">
              <div className="pipeline-number">
                2
              </div>

              <div>
                <strong>Mapper</strong>

                <span>
                  Extract Product / Category + Sales
                </span>
              </div>
            </div>

            <div className="pipeline-line"></div>

            <div className="pipeline-step">
              <div className="pipeline-number">
                3
              </div>

              <div>
                <strong>Shuffle &amp; Sort</strong>

                <span>
                  Group records by key
                </span>
              </div>
            </div>

            <div className="pipeline-line"></div>

            <div className="pipeline-step">
              <div className="pipeline-number">
                4
              </div>

              <div>
                <strong>Reducer</strong>

                <span>
                  Calculate total sales
                </span>
              </div>
            </div>

            <div className="pipeline-line"></div>

            <div className="pipeline-step">
              <div className="pipeline-number">
                5
              </div>

              <div>
                <strong>Output</strong>

                <span>
                  JSON results for dashboard
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  /* =====================================================
     SALES ANALYTICS
     ===================================================== */

  const SalesAnalytics = () => (
    <>
      <div className="page-header">
        <div>
          <h1>Sales Analytics</h1>

          <p>
            Analyze overall e-commerce sales performance
          </p>
        </div>
      </div>

      <div className="chart-card full-width">
        <h3>Monthly Sales Trend</h3>

        <p>Yearly sales analysis</p>

        <ResponsiveContainer
          width="100%"
          height={400}
        >
          <LineChart data={monthlySales}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="sales"
              stroke="#6366f1"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );

  /* =====================================================
     PRODUCTS
     ===================================================== */

  const Products = () => (
    <>
      <div className="page-header">
        <div>
          <h1>Products</h1>

          <p>
            Product-wise sales calculated using MapReduce
          </p>
        </div>
      </div>

      <div className="panel-card full-width">
        {productSales.length === 0 ? (
          <p className="loading-text">
            Loading product results...
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Rank</th>

                  <th>Product</th>

                  <th>Total Sales</th>
                </tr>
              </thead>

              <tbody>
                {productSales.map(
                  (product, index) => (
                    <tr key={product.product}>
                      <td>{index + 1}</td>

                      <td>
                        <strong>
                          {product.product}
                        </strong>
                      </td>

                      <td>
                        ₹
                        {new Intl.NumberFormat(
                          "en-IN"
                        ).format(
                          Number(product.sales)
                        )}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );

  /* =====================================================
     CATEGORIES
     ===================================================== */

  const Categories = () => (
    <>
      <div className="page-header">
        <div>
          <h1>Categories</h1>

          <p>
            Category-wise sales calculated using MapReduce
          </p>
        </div>
      </div>

      <div className="charts-grid">
        {/* DONUT */}

        <div className="chart-card">
          <h3>Category Distribution</h3>

          <p>Percentage of total sales</p>

          {categorySales.length === 0 ? (
            <div className="loading-message">
              Loading category results...
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={350}
            >
              <PieChart>
                <Pie
                  data={categorySales}
                  dataKey="value"
                  nameKey="category"
                  cx="50%"
                  cy="43%"
                  outerRadius={105}
                  innerRadius={60}
                  paddingAngle={3}
                >
                  {categorySales.map(
                    (entry, index) => (
                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index % COLORS.length
                          ]
                        }
                      />
                    )
                  )}
                </Pie>

                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(2)}%`,
                    "Sales",
                  ]}
                />

                <Legend
                  verticalAlign="bottom"
                  height={55}
                  iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* CATEGORY SALES */}

        <div className="panel-card">
          <div className="panel-header">
            <div>
              <h3>Category Sales</h3>

              <p>Reducer output</p>
            </div>
          </div>

          {categorySales.map(
            (category, index) => (
              <div
                className="product-row"
                key={category.category}
              >
                <div
                  className="category-color"
                  style={{
                    background:
                      COLORS[
                        index % COLORS.length
                      ],
                  }}
                ></div>

                <div className="product-info">
                  <strong>
                    {category.category}
                  </strong>

                  <span>
                    {category.value.toFixed(2)}%
                    of total sales
                  </span>
                </div>

                <strong className="product-sales">
                  ₹
                  {(
                    Number(category.sales) /
                    100000
                  ).toFixed(2)}
                  L
                </strong>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );

  /* =====================================================
     CITIES
     ===================================================== */

  const Cities = () => (
    <>
      <div className="page-header">
        <div>
          <h1>Cities</h1>

          <p>Regional sales performance</p>
        </div>
      </div>

      <div className="chart-card full-width">
        <h3>Sales by City</h3>

        <ResponsiveContainer
          width="100%"
          height={400}
        >
          <BarChart data={citySales}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="city" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="sales"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );

  /* =====================================================
     MAPREDUCE
     ===================================================== */

  const MapReduce = () => (
    <>
      <div className="page-header">
        <div>
          <h1>MapReduce</h1>

          <p>Big Data processing workflow</p>
        </div>
      </div>

      <div className="panel-card full-width">
        <div className="pipeline large-pipeline">
          <div className="pipeline-step">
            <div className="pipeline-number">
              1
            </div>

            <div>
              <strong>Input</strong>

              <span>
                ecommerce_sales_10000.csv
              </span>
            </div>
          </div>

          <div className="pipeline-line"></div>

          <div className="pipeline-step">
            <div className="pipeline-number">
              2
            </div>

            <div>
              <strong>Mapper</strong>

              <span>
                Extract key-value pairs
              </span>
            </div>
          </div>

          <div className="pipeline-line"></div>

          <div className="pipeline-step">
            <div className="pipeline-number">
              3
            </div>

            <div>
              <strong>Shuffle &amp; Sort</strong>

              <span>
                Group values by product/category
              </span>
            </div>
          </div>

          <div className="pipeline-line"></div>

          <div className="pipeline-step">
            <div className="pipeline-number">
              4
            </div>

            <div>
              <strong>Reducer</strong>

              <span>
                Aggregate total sales
              </span>
            </div>
          </div>

          <div className="pipeline-line"></div>

          <div className="pipeline-step">
            <div className="pipeline-number">
              5
            </div>

            <div>
              <strong>Dashboard</strong>

              <span>
                Display analytical results
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="panel-card">
          <h3>Product Reducer Output</h3>

          <p>
            {productSales.length} products processed
          </p>

          <div className="result-summary">
            <strong>
              {formatCurrency(totalRevenue)}
            </strong>

            <span>Total Product Sales</span>
          </div>
        </div>

        <div className="panel-card">
          <h3>Category Reducer Output</h3>

          <p>
            {categorySales.length} categories processed
          </p>

          <div className="result-summary">
            <strong>
              {categorySales.length}
            </strong>

            <span>Categories Processed</span>
          </div>
        </div>
      </div>
    </>
  );

  /* =====================================================
     ABOUT
     ===================================================== */

  const About = () => (
    <>
      <div className="page-header">
        <div>
          <h1>About Project</h1>

          <p>
            E-Commerce Sales Data Analysis Using Big Data
            and MapReduce
          </p>
        </div>
      </div>

      <div className="panel-card full-width about-card">
        <h2>E-Commerce Big Data Analytics</h2>

        <p>
          This project demonstrates how Big Data
          technologies can be used to analyze
          large-scale e-commerce sales data.
        </p>

        <h3>Technologies Used</h3>

        <ul>
          <li>Python</li>
          <li>MapReduce</li>
          <li>Hadoop / HDFS Concept</li>
          <li>React.js</li>
          <li>Vite</li>
          <li>Recharts</li>
          <li>CSV Dataset</li>
        </ul>

        <h3>MapReduce Operations</h3>

        <ul>
          <li>
            Product-wise total sales calculation
          </li>

          <li>
            Category-wise total sales calculation
          </li>

          <li>
            Shuffle and Sort grouping
          </li>

          <li>
            Reducer aggregation
          </li>
        </ul>
      </div>
    </>
  );

  /* =====================================================
     PAGE ROUTER
     ===================================================== */

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

      case "Sales Analytics":
        return <SalesAnalytics />;

      case "Products":
        return <Products />;

      case "Categories":
        return <Categories />;

      case "Cities":
        return <Cities />;

      case "MapReduce":
        return <MapReduce />;

      case "About":
        return <About />;

      default:
        return <Dashboard />;
    }
  };

  /* =====================================================
     APP
     ===================================================== */

  return (
    <div className="app">
      {/* MOBILE HEADER */}

      <div className="mobile-header">
        <div className="logo">
          <div className="logo-icon">
            <ShoppingCart size={20} />
          </div>

          <span>
            BigData<span>Analytics</span>
          </span>
        </div>

        <button
          className="menu-button"
          onClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
        >
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* SIDEBAR */}

      <aside
        className={`sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="sidebar-logo">
          <div className="logo-icon">
            <ShoppingCart size={20} />
          </div>

          <span>
            BigData<span>Analytics</span>
          </span>
        </div>

        <div className="sidebar-section-title">
          ANALYTICS
        </div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handlePageChange(item.name)
              }
            >
              {item.icon}

              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar">C</div>

          <div>
            <strong>Big Data Project</strong>

            <span>MapReduce Analytics</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;