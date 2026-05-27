
# apps = File.readlines('meta2020.csv')
require 'csv'
require 'json'
require 'pry'
require 'HTTParty'


public def create_aporte(ativo_id, data, quantidade, total_operacao, moeda_utilizada)
    HTTParty.post('http://localhost:5000/aportes/', debug_output: $stdout, 
        :headers => { 'Content-Type' => "application/json" },
        :body => {
            'quantidade': "#{quantidade}",
            'valorOperacao': "#{total_operacao}",
            "moedaUtilizada": "#{moeda_utilizada}",
            'data': "#{data}",
            'type': {
                'id': 1,
                'name': "Compra"
            },
            'ativo': "#{ativo_id}"
        }.to_json)
end

public def create_ativo(ticker, type)
    HTTParty.post('http://localhost:5000/ativos/', debug_output: $stdout,
        :headers => { 'Content-Type' => "application/json" },
        :body => {
            'name': "#{ticker}",
            'ticker': "#{ticker}",
            'type': {
                'id': 1,
                'name': "#{type}"
            },
            'cotacaoAtual': 35
        }.to_json)
end

file = File.readlines('bastter-system-12-01-2021.csv')

file.each do |line| 
    next if line.split.first == "Ativo"            #Pula primeira linha
    next if line == "\n"
    if line.include?('Compra   ')
        data = line.split[1] 
        quantidade = line.split[2].to_f
        total_operacao = line.split[3].to_f

        puts "Criando aporte: Compra #{quantidade} #{data} #{total_operacao}"
        self.create_aporte($ultimo_ativo_id, data, quantidade, total_operacao, $moeda_utilizada)
    else
        ticker = line.split.first
        type = line.split[1]

        $moeda_utilizada = "R$"
        $moeda_utilizada = "US$" if type == "stock" || type == "reserva_valor" 

        puts "Criando ativo: #{ticker}"
        $ultimo_ativo_id = self.create_ativo(ticker, type)['_id']
    end


end
