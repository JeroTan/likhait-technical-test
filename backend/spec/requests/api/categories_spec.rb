require 'rails_helper'

RSpec.describe "Api::Categories", type: :request do
  describe "GET /api/categories" do
    let!(:food) { Category.create!(name: "Food") }
    let!(:transport) { Category.create!(name: "Transport") }
    let!(:supplies) { Category.create!(name: "Supplies") }

    it "returns all categories" do
      get "/api/categories"

      expect(response).to have_http_status(:success)
      json = JSON.parse(response.body)
      expect(json.length).to eq(3)
      expect(json.map { |c| c["name"] }).to include("Food", "Transport", "Supplies")
    end

    it "returns categories in alphabetical order" do
      get "/api/categories"

      json = JSON.parse(response.body)
      expect(json.map { |c| c["name"] }).to eq([ "Food", "Supplies", "Transport" ])
    end
  end

  describe "POST /api/categories" do
    after do
      Category.where(name: "hidden_corruption_expenses").delete_all
      Category.where(name: @oversized_category_name).delete_all if @oversized_category_name.present?
    end

    it "creates a category and makes it visible through the API" do
      post "/api/categories",
           params: { category: { name: "hidden_corruption_expenses" } },
           as: :json

      expect(response).to have_http_status(:created)

      get "/api/categories"

      json = JSON.parse(response.body)
      expect(json.map { |category| category["name"] }).to include("hidden_corruption_expenses")
    end

    it "rejects category names longer than 100 characters" do
      @oversized_category_name = Faker::Lorem.characters(number: 101)

      post "/api/categories",
           params: { category: { name: @oversized_category_name } },
           as: :json

      expect(response).to have_http_status(:unprocessable_entity)
      error_json = JSON.parse(response.body)
      expect(error_json["errors"]).not_to be_empty

      get "/api/categories"

      json = JSON.parse(response.body)
      expect(json.map { |category| category["name"] }).not_to include(@oversized_category_name)
    end
  end
end
