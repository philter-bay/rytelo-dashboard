'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';

export function AIInsights() {
  const [question, setQuestion] = useState('');
  const [analysis, setAnalysis] = useState('');

  const analyzeRevenue = useMutation({
    mutationFn: api.analyzeRevenue,
    onSuccess: (data) => {
      setAnalysis(data.analysis);
    },
  });

  const askQuestion = useMutation({
    mutationFn: (q: string) => api.askQuestion(q),
    onSuccess: (data) => {
      setAnalysis(data.analysis);
      setQuestion('');
    },
  });

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-bold text-primary">AI-Powered Insights</h3>
      </div>

      <div className="space-y-4">
        <Button 
          onClick={() => analyzeRevenue.mutate()}
          disabled={analyzeRevenue.isPending}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {analyzeRevenue.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Analyze Revenue Trends'
          )}
        </Button>

        <div className="space-y-2">
          <Textarea
            placeholder="Ask a question about the data..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="min-h-[100px]"
          />
          <Button 
            onClick={() => question && askQuestion.mutate(question)}
            disabled={askQuestion.isPending || !question}
            className="w-full bg-accent hover:bg-accent/90"
          >
            {askQuestion.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Thinking...
              </>
            ) : (
              'Ask Question'
            )}
          </Button>
        </div>

        {analysis && (
          <div className="mt-6 p-4 rounded-lg border bg-gray-50">
            <h4 className="font-bold mb-2 text-primary">Analysis:</h4>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-700">
              {analysis}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
