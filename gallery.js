let mCurrentIndex = 0
let mImages = []
const mUrl = 'images.json'  
const mWaitTime = 5000
let mTimer = null

$(document).ready(() => {
  $('.details').hide()

  startTimer()

  $('.moreIndicator').on('click', function () {
    $(this).toggleClass('rot90 rot270')
    $('.details').slideToggle()
  })

  $('#nextPhoto').on('click', showNextPhoto)
  $('#prevPhoto').on('click', showPrevPhoto)

  fetchJSON()
})

function fetchJSON () {
  $.ajax({
    url: mUrl,
    method: 'GET',
    dataType: 'json',
    success: data => {
      mImages = data.images
      swapPhoto()
    },
    error: err => {
      console.error('Error loading JSON:', err)
    }
  })
}

function swapPhoto () {
  if (!mImages.length) return

  const img = mImages[mCurrentIndex]

  $('#photo').attr('src', img.imgPath)
  $('.location').text('Location: ' + img.imgLocation)
  $('.description').text('Description: ' + img.description)
  $('.date').text('Date: ' + img.date)
}

function showNextPhoto () {
  mCurrentIndex++
  if (mCurrentIndex >= mImages.length) {
    mCurrentIndex = 0
  }
  swapPhoto()
}

function showPrevPhoto () {
  mCurrentIndex--
  if (mCurrentIndex < 0) {
    mCurrentIndex = mImages.length - 1
  }
  swapPhoto()
}

function startTimer () {
  if (mTimer) clearInterval(mTimer)
  mTimer = setInterval(showNextPhoto, mWaitTime)
}
