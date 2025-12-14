import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import axios from 'axios';
import JobCardDetails from './JobCardDetails';
import './ManagerDashboard.css';

const ManagerDashboard = () => {
  const [jobCards, setJobCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(true);

  const columns = {
    'Created': { title: 'Created', items: [] },
    'In Progress': { title: 'In Progress', items: [] },
    'Critical Issue': { title: 'Critical Issue', items: [] },
    'Completed': { title: 'Completed', items: [] },
    'Done': { title: 'Done', items: [] }
  };

  useEffect(() => {
    fetchJobCards();
  }, []);

  const fetchJobCards = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/jobcards');
      setJobCards(response.data);
    } catch (error) {
      console.error('Error fetching job cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const organizeCards = () => {
    const organized = { ...columns };
    jobCards.forEach(card => {
      if (organized[card.status]) {
        organized[card.status].items.push(card);
      }
    });
    return organized;
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;

    if (source.droppableId === destination.droppableId) return;

    try {
      await axios.put(`http://localhost:5000/api/jobcards/${draggableId}`, {
        status: destination.droppableId
      });
      fetchJobCards();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating status');
    }
  };

  const organizedCards = organizeCards();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="manager-dashboard">
      <div className="dashboard-header">
        <h2>Kanban Board - All Job Cards</h2>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="kanban-board">
          {Object.entries(organizedCards).map(([status, column]) => (
            <div key={status} className="kanban-column">
              <div className="kanban-column-header">
                <h3>{column.title}</h3>
                <span className="card-count">{column.items.length}</span>
              </div>
              <Droppable droppableId={status}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`kanban-column-content ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                  >
                    {column.items.map((card, index) => (
                      <Draggable
                        key={card._id}
                        draggableId={card._id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`kanban-card ${snapshot.isDragging ? 'dragging' : ''}`}
                            onClick={() => setSelectedCard(card)}
                          >
                            <div className="kanban-card-header">
                              <strong>{card.jobCardNumber}</strong>
                            </div>
                            <div className="kanban-card-body">
                              <p><strong>Vehicle:</strong> {card.vehicleType} - {card.vehicleNumber}</p>
                              <p><strong>Customer:</strong> {card.customerName}</p>
                              {card.technician && (
                                <p><strong>Technician:</strong> {card.technician.name}</p>
                              )}
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      {selectedCard && (
        <JobCardDetails
          jobCard={selectedCard}
          onClose={() => setSelectedCard(null)}
          role="Workshop Manager"
        />
      )}
    </div>
  );
};

export default ManagerDashboard;

