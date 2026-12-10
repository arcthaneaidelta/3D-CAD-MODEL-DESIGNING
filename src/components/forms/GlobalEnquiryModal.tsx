import React from 'react';
import { Modal } from '../common/Modal';
import { EnquiryForm } from './EnquiryForm';
import { useEnquiry } from '../../app/EnquiryContext';

export const GlobalEnquiryModal: React.FC = () => {
  const { isOpen, closeEnquiry, selectedCabin } = useEnquiry();

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeEnquiry}
      title={selectedCabin ? `Enquire about ${selectedCabin}` : 'Start your cabin enquiry'}
      maxWidth="max-w-2xl"
    >
      <p className="text-sm text-[#77786F] mb-6 -mt-2">
        Tell us a little about your garden, intended use, and preferred dimensions.
      </p>
      <EnquiryForm defaultCabin={selectedCabin} />
    </Modal>
  );
};
