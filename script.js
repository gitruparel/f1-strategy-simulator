$(document).ready(() => {
    $(document).on('click', '.tire-card', function() {
        if($(this).css('display') === 'none') return;
        $(this).siblings().removeClass('selected');
        $(this).addClass('selected').find(':radio').prop('checked', true);
    });

    $('#weather').on('change', function() {
        let isRain = $(this).val() === 'rain';
        $('.tire-card.wet').toggle(isRain).css('display', isRain ? 'flex' : 'none');
        if (!isRain) $(':radio:checked[value="wet"]').closest('.tire-options').find('.soft').click();
    });

    const generatePitSliders = () => {
        let n = +$('#num_stops').val(), isRain = $('#weather').val() === 'rain', wDisp = isRain ? 'flex' : 'none';
        $('#slidersContainer').html(Array.from({length: n}, (_, i) => {
            let step = Math.floor(50 / (n + 1)) * (i + 1);
            return `
            <div class="pit-stop-block" style="background: rgba(255,255,255,0.02); padding: 1rem; border-radius: 4px; margin-bottom: 1rem; border-left: 3px solid var(--f1-red);">
                <label>Pit Stop ${i+1} Lap: <span id="dp_${i+1}" class="f1-red">${step}</span></label>
                <input type="range" name="pit_lap" class="slider pit-slider" min="1" max="50" value="${step}" id="pl_${i+1}" style="margin-bottom:1rem" required>
                <label>Change to Tire:</label>
                <div class="tire-options pit-tire-group">
                    ${['soft','medium','hard','wet'].map(t => 
                        `<label class="tire-card ${t}" style="display:${t==='wet'?wDisp:'flex'}">
                            <input type="radio" name="pit_tire_${i+1}" value="${t}" required>
                            <span class="tire-ring ${t==='soft'?'red':t==='medium'?'yellow':t==='hard'?'white':'blue'}"></span> ${t.charAt(0).toUpperCase()+t.slice(1)}
                        </label>`
                    ).join('')}
                </div>
            </div>`;
        }).join(''));
    };

    $('#num_stops').on('change', generatePitSliders);
    generatePitSliders();

    $(document).on('input', '.pit-slider', function() { $(`#dp_${this.id.split('_')[1]}`).text(this.value); });

    $('#resetBtn').on('click', () => {
        $('#resultSection').hide(); $('#configSection').fadeIn();
        $('#strategyForm')[0].reset();
        $('.tire-card').removeClass('selected');
        $('#weather').trigger('change'); generatePitSliders();
        $('#usernameError, #pitLapError').text('');
    });

    $('#strategyForm').on('submit', e => {
        e.preventDefault();
        let user = $('#username').val().trim(), startTire = $(':radio[name="starting_tire"]:checked').val(),
            weather = $('#weather').val(), nStops = +$('#num_stops').val();
        
        $('#usernameError, #pitLapError').text('');
        if (!user) return $('#usernameError').text('Required.');
        
        let laps = [], tires = [];
        $('.pit-slider').each((i, el) => {
            laps.push(+el.value);
            tires.push($(`:radio[name="pit_tire_${i+1}"]:checked`).val());
        });

        if (!startTire || tires.includes(undefined)) return alert("Select all tires!");
        if (laps.some((l, i) => i > 0 && l <= laps[i-1])) return $('#pitLapError').text('Must be chronological.');

        let tSeq = [startTire, ...tires], tString = tSeq.map(t=>t[0].toUpperCase() + t.slice(1)).join(" > ");
        if (tString.length > 50) tString = tSeq.map(t=>t[0].toUpperCase()).join(">");

        let time = 4500 + (nStops * 25) + (weather === 'rain' ? 150 : 0), stints = [laps[0], ...laps.slice(1).map((l, i) => l - laps[i]), 50 - laps[laps.length-1]];
        let maxW = 0, wearPen = 0, ideals = {soft:16, medium:26, hard:35, wet:22}, bonus = {soft:-1, medium:0, hard:1.2, wet:2.0};

        stints.forEach((len, i) => {
            let t = tSeq[i];
            time += len * (bonus[t] + (weather === 'rain' && t !== 'wet' ? 5 : 0));
            maxW = Math.max(maxW, (len / ideals[t]) * 100);
            if (len > ideals[t]) wearPen += Math.pow(len - ideals[t], 2) * 0.5;
        });

        time += Math.round(wearPen);
        let fmTime = [Math.floor(time/3600), Math.floor((time%3600)/60), Math.floor(time%60)].map(v=>String(v).padStart(2,'0')).join(':').replace(/^0[0-9]:/, m=>m[1]+':');

        $('#configSection').hide(); $('#loader').show();
        setTimeout(() => {
            $('#loader').hide();
            $('#totalTimeDisplay').text(fmTime); $('#ratingDisplay').text(`${time < 4600 ? "Optimal" : time < 4820 ? "Decent" : "Poor"} Strategy`);
            let wBar = Math.min(100, Math.round(maxW));
            $('#wearStatus').text(`Max degradation hit ${wBar}%`);
            $('#wearBar').css('width', '0%').css('background', `linear-gradient(90deg, ${wBar>80?'#ff3333, #e10600':wBar>50?'#fada5e, #ff8c00':'#33cc33, #fada5e'})`);
            setTimeout(() => $('#wearBar').css('width', wBar+'%'), 50);
            $('#resultSection').fadeIn();
            
            $.post('api/save_strategy.php', {username: user, tire_type: tString, pit_lap: laps.join(", "), weather, total_time: time}, res => res.status==='success' && fetchLeaderboard(), 'json');
        }, 1500);
    });

    const fetchLeaderboard = () => fetch('api/get_leaderboard.php').then(r=>r.json()).then(r => 
        $('#leaderboardList').html(r.data?.length ? r.data.map((i, idx) => `
            <div class="lb-item">
                <div><div class="lb-user">#${idx+1} ${i.username}</div><div class="lb-details">${i.tire_type.length>30?i.tire_type.substring(0,27)+'...':i.tire_type} | Lap: [${i.pit_lap}] | ${i.weather}</div></div>
                <div class="lb-time">${[Math.floor(i.total_time/3600), Math.floor((i.total_time%3600)/60), Math.floor(i.total_time%60)].map(v=>String(v).padStart(2,'0')).join(':').replace(/^0[0-9]:/, m=>m[1]+':')}</div>
            </div>`).join('') : '<p class="text-muted">No strategies.</p>')
    ).catch(e => $('#leaderboardList').html('<p class="error-msg">Error loading.</p>'));

    const fetchF1Drivers = () => fetch('api/get_drivers.php').then(r=>r.json()).then(r => 
        $('#driversList').html(r.MRData?.DriverTable?.Drivers?.map(d => `<div class="driver-item"><span class="driver-name">${d.givenName} ${d.familyName}</span><span class="driver-nat">${d.nationality}</span></div>`).join('') || 'Error')
    ).catch(e => $('#driversList').html('<p class="error-msg">Failed to load drivers.</p>'));

    $('#refreshLeaderboard').on('click', fetchLeaderboard);
    fetchLeaderboard(); fetchF1Drivers();
});
