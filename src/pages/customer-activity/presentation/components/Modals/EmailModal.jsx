import React, { useRef } from 'react';
import Label from "../../../../../shared/presentation/components/text/Label";
import InputField from '../../../../../shared/presentation/components/field/Input';
import Title from '../../../../../shared/presentation/components/Title';

function EmailModal({ show, onClose, leadsData }) {
  const modalRef = useRef(null);
  
  const handleSendEmail = () => {
    const subject = document.getElementById('email-subject').value;
    const body = document.getElementById('email-body').value;
    const leadsEmail = document.getElementById('kirim-ke-leads').checked ? leadsData.email_leads : null;
    const salesEmail = document.getElementById('kirim-ke-sales').checked ? leadsData.email_sales : null;
    const bmEmail = document.getElementById('kirim-ke-branch-manager').checked ? leadsData.email_branch_manager : null;

    const emails = [leadsEmail, salesEmail, bmEmail].filter(Boolean);

    if (emails.length === 0) {
      alert('Pilih setidaknya satu penerima.');
      return;
    }

    // Logic untuk mengirim email ke backend
    console.log('Mengirim email...', { subject, body, recipients: emails });

    // Tutup modal setelah dikirim
    onClose();
  };

  return (
    <div
      ref={modalRef}
      className={`fixed inset-0 z-50 overflow-y-auto transform transition-all ease-in-out duration-300 ${show ? 'block opacity-100 scale-100' : 'hidden opacity-0 scale-95'}`}
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="flex items-center justify-center min-h-screen p-4  ">
        <div className="relative bg-white w-full max-w-2xl p-6 rounded-lg shadow-xl dark:bg-gray-700">
          <button
            type="button"
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            onClick={onClose}
          >
            &times;
          </button>
          <div className="text-center mb-6">
            <Title className="text-center" subtitle="Kirim email ke Leads, Sales, dan Branch Manager" >Kirim Email</Title>
          </div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="email-subject">Subject</Label>
              <InputField type="text" id="email-subject" className="mt-1 block w-full rounded-md border-gray-300 p-2" placeholder="Subject" />
            </div>
            <div>
              <label htmlFor="email-body" className="block text-sm font-medium text-gray-700">Body</label>
              <textarea id="email-body" className="mt-1 block w-full rounded-md border-gray-300 p-2" rows="5" placeholder="Body"></textarea>
            </div>
            <div>
              <Label>Kirim ke:</Label>
              <div className="space-y-2 mt-2">
                <div className="flex items-center">
                  <InputField type="checkbox" id="kirim-ke-leads" className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                  <Label htmlFor="kirim-ke-leads" className="ml-2 block text-sm text-gray-900">Leads (<span id="txt-email-leads">{leadsData.email_leads || '-'}</span>)</Label>
                </div>
                <div className="flex items-center">
                  <InputField type="checkbox" id="kirim-ke-sales" className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                  <Label htmlFor="kirim-ke-sales" className="ml-2 block text-sm text-gray-900">Sales (<span id="txt-email-sales">{leadsData.email_sales || '-'}</span>)</Label>
                </div>
                <div className="flex items-center">
                  <InputField type="checkbox" id="kirim-ke-branch-manager" className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                  <Label htmlFor="kirim-ke-branch-manager" className="ml-2 block text-sm text-gray-900">Branch Manager (<span id="txt-email-branch-manager">{leadsData.email_branch_manager || '-'}</span>)</Label>
                </div>
              </div>
            </div>
            <div className="flex justify-center space-x-4 mt-6">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={handleSendEmail}
              >
                Kirim
              </button>
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={onClose}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailModal;