import type { Invoice } from "../../types";

interface InvoicePrintProps {
  invoice: Invoice;
  companyName?: string;
  companyAddress?: string;
  companyPhone?: string;
  companyEmail?: string;
  companyLogo?: string;
}

export const InvoicePrint = ({
  invoice,
  companyName = "Your Company Name",
  companyAddress = "123 Business St, City, State 12345",
  companyPhone = "+1 (555) 123-4567",
  companyEmail = "info@company.com",
  companyLogo,
}: InvoicePrintProps) => {
  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const totalTax = invoice.items.reduce(
    (sum, item) => sum + (item.tax || 0),
    0
  );
  const totalDiscount = invoice.items.reduce(
    (sum, item) => sum + (item.discount || 0),
    0
  );

  return (
    <div className="print-content bg-white p-8 max-w-4xl mx-auto">
      <style>{`
        @media print {
          @page {
            margin: 0.5in;
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Header */}
      <div className="mb-8 border-b-2 border-gray-300 pb-6">
        <div className="flex items-start justify-between">
          <div>
            {companyLogo && (
              <img
                src={companyLogo}
                alt="Company Logo"
                className="h-16 mb-4"
              />
            )}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {companyName}
            </h1>
            <div className="text-sm text-gray-600 space-y-1">
              <p>{companyAddress}</p>
              <p>Phone: {companyPhone}</p>
              <p>Email: {companyEmail}</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-4xl font-bold text-primary-600 mb-2">
              INVOICE
            </h2>
            <div className="text-sm text-gray-600 space-y-1">
              <p>
                <span className="font-semibold">Invoice #:</span>{" "}
                {invoice.invoiceNumber}
              </p>
              <p>
                <span className="font-semibold">Date:</span>{" "}
                {new Date(invoice.date).toLocaleDateString()}
              </p>
              {invoice.dueDate && (
                <p>
                  <span className="font-semibold">Due Date:</span>{" "}
                  {new Date(invoice.dueDate).toLocaleDateString()}
                </p>
              )}
              <p>
                <span className="font-semibold">Status:</span>{" "}
                <span className="uppercase font-bold">{invoice.status}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bill To */}
      <div className="mb-8 grid grid-cols-2 gap-8">
        <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
              Bill To:
            </h3>
            <div className="text-sm text-gray-700">
              <p className="font-semibold text-lg">{invoice.customer}</p>
              {invoice.billingAddress && (
                <p className="mt-2 whitespace-pre-line">
                  {invoice.billingAddress}
                </p>
              )}
            </div>
        </div>
        {invoice.shippingAddress && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
              Ship To:
            </h3>
            <div className="text-sm text-gray-700 whitespace-pre-line">
              {invoice.shippingAddress}
            </div>
          </div>
        )}
      </div>

      {/* Items Table */}
      <div className="mb-6">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-300">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">
                Item
              </th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">
                Description
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-900">
                Qty
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-900">
                Unit Price
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-900">
                Discount
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-900">
                Tax
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-900">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr
                key={item.id || index}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="py-3 px-4 text-gray-900">
                  {item.product || item.sku || "N/A"}
                </td>
                <td className="py-3 px-4 text-gray-700 text-sm">
                  {item.description || "-"}
                </td>
                <td className="py-3 px-4 text-right text-gray-900">
                  {item.quantity}
                </td>
                <td className="py-3 px-4 text-right text-gray-900">
                  ${item.unitPrice.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right text-gray-900">
                  {item.discount ? `$${item.discount.toFixed(2)}` : "-"}
                </td>
                <td className="py-3 px-4 text-right text-gray-900">
                  {item.tax ? `$${item.tax.toFixed(2)}` : "-"}
                </td>
                <td className="py-3 px-4 text-right font-semibold text-gray-900">
                  $
                  {(
                    item.quantity * item.unitPrice -
                    (item.discount || 0) +
                    (item.tax || 0)
                  ).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-8">
        <div className="w-80">
          <div className="space-y-2 border-t-2 border-gray-300 pt-4">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {totalDiscount > 0 && (
              <div className="flex justify-between text-gray-700">
                <span>Discount:</span>
                <span>-${totalDiscount.toFixed(2)}</span>
              </div>
            )}
            {totalTax > 0 && (
              <div className="flex justify-between text-gray-700">
                <span>Tax:</span>
                <span>${totalTax.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-2xl font-bold text-gray-900 border-t-2 border-gray-300 pt-2 mt-2">
              <span>Total:</span>
              <span>${invoice.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Terms & Notes */}
      {(invoice.paymentTerms || invoice.notes) && (
        <div className="grid grid-cols-2 gap-8 mb-8">
            {invoice.terms && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">
                  Terms & Conditions:
                </h3>
                <p className="text-sm text-gray-700">{invoice.terms}</p>
              </div>
            )}
          {invoice.notes && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Notes:
              </h3>
              <p className="text-sm text-gray-700 whitespace-pre-line">
                {invoice.notes}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="border-t-2 border-gray-300 pt-6 text-center text-xs text-gray-500">
        <p>Thank you for your business!</p>
        <p className="mt-2">
          This is a computer-generated invoice. No signature required.
        </p>
      </div>
    </div>
  );
};

