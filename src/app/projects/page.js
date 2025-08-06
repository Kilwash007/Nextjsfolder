// src/app/projects/page.js

import Image from "next/image";

export default function ProjectsPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Projects</h1>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/project1.png"
            alt="Project 1"
            width={400}
            height={250}
            className="rounded"
          />
          <h2 className="text-xl font-semibold mt-3">Client Web Portal</h2>
          <p className="text-gray-600">
            The Roadrims Logistics Client Web Portal is a secure, user-friendly
            platform that enables customers to seamlessly manage their logistics
            needs. Clients can request trips, view real-time tracking of cargo,
            receive instant quotations, manage invoices, and access historical
            trip data. The portal also integrates AI-powered route optimization
            for efficient delivery planning and cost management.
          </p>
          <h3 className="text-lg font-medium mt-4 mb-1">Tech Stack:</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>
              <strong>Frontend:</strong> React.js (for dynamic and responsive
              UI)
            </li>
            <li>
              <strong>Backend:</strong> FastAPI (Python) for high-performance
              APIs
            </li>
            <li>
              <strong>Database:</strong> PostgreSQL for secure and scalable data
              storage
            </li>
            <li>
              <strong>Hosting & Infrastructure:</strong> AWS (EC2, S3, RDS) for
              reliability and scalability
            </li>
            <li>
              <strong>Maps & Tracking:</strong> Google Maps API for geolocation
              and routing
            </li>
            <li>
              <strong>Authentication & Security:</strong> JWT-based
              authentication, HTTPS/SSL encryption
            </li>
          </ul>
        </div>

        {/* You can duplicate this block for more projects */}
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/project2.png"
            alt="Project 2"
            width={400}
            height={250}
            className="rounded"
          />
          <h2 className="text-xl font-semibold mt-3">Driver Mobile App</h2>
          <p className="text-gray-600">
            The Roadrims Driver Mobile App streamlines operations for drivers by
            providing trip assignments, route navigation, cargo status updates,
            and proof-of-delivery submission. The app also supports driver
            performance tracking and instant communication with dispatch.
          </p>
          <h3 className="text-lg font-medium mt-4 mb-1">Tech Stack:</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>
              <strong>Frontend (Mobile):</strong> React Native for
              cross-platform Android & iOS support
            </li>
            <li>
              <strong>Backend:</strong> FastAPI (Python) for real-time API
              services
            </li>
            <li>
              <strong>Database:</strong> PostgreSQL
            </li>
            <li>
              <strong>Maps & Navigation:</strong> Google Maps SDK for
              turn-by-turn navigation and trip tracking
            </li>
            <li>
              <strong>Push Notifications:</strong> Firebase Cloud Messaging
              (FCM) for instant updates
            </li>
            <li>
              <strong>Hosting & Infrastructure:</strong> AWS for secure backend
              hosting and data management
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
