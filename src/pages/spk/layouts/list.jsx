import React, { useState, useMemo } from 'react';

// Custom hook for SPK data management with AJAX
const useSPKData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Simulate AJAX call - replace with actual API endpoint
  const fetchSPKData = async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock API response - replace with actual fetch call
      const mockResponse = await simulateAPICall(filters);
      setData(mockResponse);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Simulate actual API call structure
  const simulateAPICall = async (filters) => {
    // This would be your actual AJAX call:
    // const response = await fetch('/api/spk', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(filters)
    // });
    // return response.json();

    // Mock data for demonstration
    let mockData = [
      {
        id: 1,
        nomor: 'SPK-2024-001',
        tgl_spk: '2024-01-15',
        nama_perusahaan: 'PT. Teknologi Maju',
        nama_site: 'Jakarta Pusat',
        status: 'Draft',
        status_spk_id: 1,
        created_by: 'John Doe',
        status_color: 'bg-yellow-100 text-yellow-800'
      },
      {
        id: 2,
        nomor: 'SPK-2024-002',
        tgl_spk: '2024-01-16',
        nama_perusahaan: 'CV. Digital Solutions',
        nama_site: 'Bandung',
        status: 'Approved',
        status_spk_id: 2,
        created_by: 'Jane Smith',
        status_color: 'bg-green-100 text-green-800'
      },
      {
        id: 3,
        nomor: 'SPK-2024-003',
        tgl_spk: '2024-01-17',
        nama_perusahaan: 'PT. Inovasi Kreatif',
        nama_site: 'Surabaya',
        status: 'In Progress',
        status_spk_id: 3,
        created_by: 'Mike Johnson',
        status_color: 'bg-blue-100 text-blue-800'
      },
      {
        id: 4,
        nomor: 'SPK-2024-004',
        tgl_spk: '2024-01-18',
        nama_perusahaan: 'UD. Mitra Sejati',
        nama_site: 'Medan',
        status: 'Completed',
        status_spk_id: 4,
        created_by: 'Sarah Williams',
        status_color: 'bg-gray-100 text-gray-800'
      },
      {
        id: 5,
        nomor: 'SPK-2024-005',
        tgl_spk: '2024-01-19',
        nama_perusahaan: 'PT. Global Network',
        nama_site: 'Makassar',
        status: 'Draft',
        status_spk_id: 1,
        created_by: 'David Brown',
        status_color: 'bg-yellow-100 text-yellow-800'
      },
      {
        id: 6,
        nomor: 'SPK-2024-006',
        tgl_spk: '2024-01-20',
        nama_perusahaan: 'CV. Smart Tech',
        nama_site: 'Denpasar',
        status: 'Rejected',
        status_spk_id: 5,
        created_by: 'Lisa Davis',
        status_color: 'bg-red-100 text-red-800'
      },
      {
        id: 7,
        nomor: 'SPK-2024-007',
        tgl_spk: '2024-01-21',
        nama_perusahaan: 'PT. Mandiri Karya',
        nama_site: 'Yogyakarta',
        status: 'Approved',
        status_spk_id: 2,
        created_by: 'Robert Wilson',
        status_color: 'bg-green-100 text-green-800'
      },
      {
        id: 8,
        nomor: 'SPK-2024-008',
        tgl_spk: '2024-01-22',
        nama_perusahaan: 'CV. Bintang Lima',
        nama_site: 'Palembang',
        status: 'In Progress',
        status_spk_id: 3,
        created_by: 'Emma Taylor',
        status_color: 'bg-blue-100 text-blue-800'
      }
    ];

    // Apply filters to mock data
    if (filters.tgl_dari) {
      mockData = mockData.filter(item => new Date(item.tgl_spk) >= new Date(filters.tgl_dari));
    }
    if (filters.tgl_sampai) {
      mockData = mockData.filter(item => new Date(item.tgl_spk) <= new Date(filters.tgl_sampai));
    }
    if (filters.status) {
      mockData = mockData.filter(item => item.status_spk_id === parseInt(filters.status));
    }
    if (filters.search) {
      mockData = mockData.filter(item =>
        item.nomor.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.nama_perusahaan.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.nama_site.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.status.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.created_by.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    return {
      success: true,
      data: mockData,
      pagination: {
        current_page: filters.page || 1,
        per_page: filters.per_page || 25,
        total: mockData.length,
        last_page: Math.ceil(mockData.length / (filters.per_page || 25))
      }
    };
  };

  return { data, loading, error, fetchSPKData };
};

const SPKList = () => {
  // Use custom hook for data management
  const { data: apiResponse, loading, error, fetchSPKData } = useSPKData();
  
  // Local state for UI
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(25);
  const [filters, setFilters] = useState({
    tgl_dari: '',
    tgl_sampai: '',
    status: ''
  });

  const statusOptions = [
    { id: '', nama: '- Semua Status -' },
    { id: 1, nama: 'Draft' },
    { id: 2, nama: 'Approved' },
    { id: 3, nama: 'In Progress' },
    { id: 4, nama: 'Completed' },
    { id: 5, nama: 'Rejected' }
  ];

  // Extract data from API response
  const spkData = apiResponse?.data || [];
  const pagination = apiResponse?.pagination || {};

  // Pagination logic for display
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return spkData.slice(startIndex, startIndex + itemsPerPage);
  }, [spkData, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(spkData.length / itemsPerPage);

  // Handle filter changes
  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle filter submit - triggers AJAX call
  const handleFilterSubmit = async () => {
    setCurrentPage(1);
    await fetchSPKData({
      ...filters,
      search: searchTerm,
      page: 1,
      per_page: itemsPerPage
    });
  };

  // Handle search with debounce effect
  const handleSearch = async (searchValue) => {
    setSearchTerm(searchValue);
    setCurrentPage(1);
    
    // Debounce search
    const timeoutId = setTimeout(async () => {
      await fetchSPKData({
        ...filters,
        search: searchValue,
        page: 1,
        per_page: itemsPerPage
      });
    }, 500);

    return () => clearTimeout(timeoutId);
  };

  // Handle page change
  const handlePageChange = async (page) => {
    setCurrentPage(page);
    await fetchSPKData({
      ...filters,
      search: searchTerm,
      page: page,
      per_page: itemsPerPage
    });
  };

  // Initial data load
  React.useEffect(() => {
    fetchSPKData({
      page: 1,
      per_page: itemsPerPage
    });
  }, []);

  // Export functions
  const exportToCSV = () => {
    const headers = ['No SPK', 'Tanggal', 'Leads/Customer', 'Site', 'Status', 'Created By'];
    const csvContent = [
      headers.join(','),
      ...spkData.map(row => [
        row.nomor,
        row.tgl_spk,
        row.nama_perusahaan,
        row.nama_site,
        row.status,
        row.created_by
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spk-data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Pagination component
  const Pagination = () => {
    const getPageNumbers = () => {
      const pages = [];
      const maxVisible = 5;
      let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
      let end = Math.min(totalPages, start + maxVisible - 1);
      
      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      return pages;
    };

    if (totalPages <= 1) return null;

    return (
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 border-t border-gray-200">
        <div className="flex-1 flex justify-between sm:hidden">
          <button
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1 || loading}
            className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages || loading}
            className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700">
              Showing <span className="font-medium">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
              <span className="font-medium">
                {Math.min(currentPage * itemsPerPage, spkData.length)}
              </span> of{' '}
              <span className="font-medium">{spkData.length}</span> results
            </p>
          </div>
          <div>
            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
              <button
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1 || loading}
                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {getPageNumbers().map(page => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  disabled={loading}
                  className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                    currentPage === page
                      ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                      : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || loading}
                className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </nav>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">SPK</h1>
              <nav className="flex" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-3">
                  <li className="inline-flex items-center">
                    <span className="text-gray-400 hover:text-gray-600">Sales</span>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <span className="text-gray-400 mx-2">/</span>
                      <span className="text-gray-600 font-medium">SPK</span>
                    </div>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Main Card */}
        <div className="bg-white shadow-sm rounded-lg">
          {/* Filter Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tanggal Dari
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={filters.tgl_dari}
                  onChange={(e) => handleFilterChange('tgl_dari', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tanggal Sampai
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={filters.tgl_sampai}
                  onChange={(e) => handleFilterChange('tgl_sampai', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status Data
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                >
                  {statusOptions.map(status => (
                    <option key={status.id} value={status.id}>
                      {status.nama}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleFilterSubmit}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                    </svg>
                  )}
                  Filter
                </button>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search SPK..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                {/* Export Button */}
                <button
                  onClick={exportToCSV}
                  disabled={loading || spkData.length === 0}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export CSV
                </button>

                {/* Add SPK Button */}
                <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Tambah SPK
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      No SPK
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tanggal
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Leads/Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Site
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created By
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-12 text-center">
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                          <span className="ml-2 text-gray-600">Loading...</span>
                        </div>
                      </td>
                    </tr>
                  ) : paginatedData.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                        {searchTerm || filters.tgl_dari || filters.tgl_sampai || filters.status ? 
                          'No data found with current filters' : 
                          'No data available'
                        }
                      </td>
                    </tr>
                  ) : (
                    paginatedData.map((item) => (
                      <tr
                        key={item.id}
                        className={`hover:bg-gray-50 ${
                          item.status_spk_id === 1 ? 'bg-orange-50' : ''
                        }`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {item.nomor}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(item.tgl_spk).toLocaleDateString('id-ID')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.nama_perusahaan}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {item.nama_site}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${item.status_color}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {item.created_by}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors" title="View">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            </button>
                            <button className="text-yellow-600 hover:text-yellow-900 p-1 rounded hover:bg-yellow-50 transition-colors" title="Edit">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors" title="Delete">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SPKList;