import React from 'react';
import { FileText, Image as ImageIcon, ChevronRight } from 'lucide-react';
import { DocumentWithProperty, CATEGORY_COLORS } from '../types/document';
import { format, differenceInDays, isPast } from 'date-fns';

interface DocumentRowProps {
  document: DocumentWithProperty;
  onClick: () => void;
}

export const DocumentRow: React.FC<DocumentRowProps> = ({ document, onClick }) => {
  const isImage = document.file_url.match(/\.(jpg|jpeg|png)$/i);
  
  const getDeadlineStatus = () => {
    if (!document.deadline_date) return null;
    
    const daysUntil = differenceInDays(new Date(document.deadline_date), new Date());
    
    if (isPast(new Date(document.deadline_date))) {
      return { color: 'bg-red-100 text-red-700', text: 'Overdue' };
    } else if (daysUntil <= 30) {
      return { color: 'bg-amber-100 text-amber-700', text: `${daysUntil}d left` };
    } else {
      return { color: 'bg-green-100 text-green-700', text: 'Valid' };
    }
  };

  const deadlineStatus = getDeadlineStatus();

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 p-4 bg-white hover:bg-gray-50 transition-colors border-b border-gray-100"
    >
      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
        {isImage ? (
          <ImageIcon size={20} className="text-gray-600" />
        ) : (
          <FileText size={20} className="text-gray-600" />
        )}
      </div>

      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-gray-900 truncate">{document.doc_type}</span>
          <span className={`text-xs px-2 py-0.5 rounded font-semibold ${CATEGORY_COLORS[document.doc_category]}`}>
            {document.doc_category}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>{format(new Date(document.uploaded_at), 'dd MMM yyyy')}</span>
          {document.property_address && (
            <>
              <span>•</span>
              <span className="truncate">{document.property_address}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        {deadlineStatus && (
          <span className={`text-xs px-2 py-1 rounded font-semibold ${deadlineStatus.color}`}>
            {deadlineStatus.text}
          </span>
        )}
        <ChevronRight size={20} className="text-gray-400" />
      </div>
    </button>
  );
};
