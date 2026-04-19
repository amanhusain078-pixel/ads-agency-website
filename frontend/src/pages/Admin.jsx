import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Admin() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API}/leads`);
        setLeads(res.data);
      } catch (e) {
        setErr("Failed to load leads");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div data-testid="admin-page" className="min-h-screen bg-white text-black p-6 md:p-12">
      <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-8">
        <div>
          <p className="overline">Foxcom Media — Internal</p>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter">
            Leads Inbox
          </h1>
        </div>
        <Link to="/" data-testid="admin-home-link" className="btn-secondary">
          ← Back to site
        </Link>
      </div>

      <div className="mb-6 font-mono text-xs uppercase tracking-widest text-gray-500">
        Total: <span data-testid="admin-leads-count" className="text-black font-bold">{leads.length}</span>
      </div>

      {loading && <p className="font-mono text-sm">Loading…</p>}
      {err && <p className="font-mono text-sm text-red-600">{err}</p>}

      {!loading && leads.length === 0 && (
        <div className="border border-black p-10 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-gray-500">
            No leads yet
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-t border-l border-black">
        {leads.map((l) => (
          <div
            key={l.id}
            data-testid={`admin-lead-${l.id}`}
            className="border-r border-b border-black p-6 bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-display text-xl font-bold uppercase">{l.name}</p>
                <p className="font-mono text-xs text-gray-500">{l.email}</p>
              </div>
              <span className="tag">
                {new Date(l.created_at).toLocaleDateString()}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs">
              {l.company && (
                <><dt className="text-gray-500">Company</dt><dd>{l.company}</dd></>
              )}
              {l.website && (
                <><dt className="text-gray-500">Website</dt><dd className="truncate">{l.website}</dd></>
              )}
              {l.monthly_ad_spend && (
                <><dt className="text-gray-500">Spend</dt><dd>{l.monthly_ad_spend}</dd></>
              )}
            </dl>
            {(l.goals || l.message) && (
              <p className="mt-4 text-sm text-gray-700 whitespace-pre-wrap">
                {l.goals || l.message}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
