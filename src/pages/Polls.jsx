import Card from '../components/common/Card';
import Button from '../components/common/Button';

export default function Polls({ polls, setPolls }) {
  const handleVote = (pollId, optionId) => {
    setPolls(polls.map(poll => {
      if (poll.id === pollId && !poll.hasVoted) {
        const updatedOptions = poll.options.map(opt => {
          if (opt.id === optionId) {
            return { ...opt, votes: opt.votes + 1 };
          }
          return opt;
        });
        
        return {
          ...poll,
          options: updatedOptions,
          totalVotes: poll.totalVotes + 1,
          hasVoted: true,
          selectedOptionId: optionId
        };
      }
      return poll;
    }));
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="flex justify-between items-center mb-4" style={{ paddingTop: '16px' }}>
        <h2 className="display-large" style={{ fontSize: '2.5rem' }}>Society Polls</h2>
      </div>

      <div>
        {polls.length === 0 ? (
          <Card className="text-center">
            <p className="body-large text-on-surface-variant" style={{ padding: '24px 0' }}>No active polls.</p>
          </Card>
        ) : (
          polls.map(poll => (
            <Card key={poll.id}>
              <h3 className="title-large mb-4">{poll.question}</h3>
              
              {!poll.hasVoted ? (
                <div>
                  {poll.options.map(option => (
                    <Button 
                      key={option.id}
                      variant="outline"
                      style={{ display: 'block', width: '100%', textAlign: 'left', marginBottom: '12px' }}
                      onClick={() => handleVote(poll.id, option.id)}
                    >
                      ○ {option.text}
                    </Button>
                  ))}
                  <p className="label-medium text-on-surface-variant mt-2">
                    Select an option to vote.
                  </p>
                </div>
              ) : (
                <div>
                  {poll.options.map(option => {
                    const percentage = poll.totalVotes > 0 
                      ? Math.round((option.votes / poll.totalVotes) * 100) 
                      : 0;
                      
                    const isSelected = poll.selectedOptionId === option.id;

                    return (
                      <div key={option.id} className="mb-4">
                        <div className="flex justify-between mb-2" style={{ fontSize: '0.9rem' }}>
                          <span style={{ fontWeight: isSelected ? '600' : 'normal' }}>
                            {option.text} {isSelected && '(Your vote)'}
                          </span>
                          <span>{percentage}%</span>
                        </div>
                        <div style={{ backgroundColor: 'var(--md-surface-variant)', borderRadius: '4px', height: '12px', overflow: 'hidden' }}>
                          <div 
                            style={{ 
                              backgroundColor: isSelected ? 'var(--md-primary)' : 'var(--md-outline)', 
                              width: `${percentage}%`, 
                              height: '100%',
                              borderRadius: '4px'
                            }}
                          ></div>
                        </div>
                        <div className="label-medium text-on-surface-variant mt-1" style={{ textAlign: 'right' }}>
                          {option.votes} votes
                        </div>
                      </div>
                    );
                  })}
                  <p className="label-medium text-on-surface-variant mt-4" style={{ textAlign: 'center' }}>
                    Total votes: {poll.totalVotes}
                  </p>
                </div>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
