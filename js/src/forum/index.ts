import app from 'flarum/forum/app';
import {extend} from 'flarum/common/extend';
import Avatar, {IAvatarAttrs} from 'flarum/common/components/Avatar';

app.initializers.add('clarkwinkelmann-circle-groups', () => {

    extend(Avatar.prototype, 'view', function (vdom, vnode) {
        const {user} = vnode.attrs as IAvatarAttrs;

        if (!user) {
            return;
        }

        const groups = user.groups();

        // If a user has no groups or groups have not been loaded, false might be returned
        // We'll skip this part if this happens
        if (!Array.isArray(groups)) {
            return;
        }

        // Find the first group that has a color
        // We don't read badges because we would need to support every badge component and its attrs
        const firstColoredGroup = groups.find(group => {
            return group && group.color();
        });

        // If there are no color groups, skip
        if (!firstColoredGroup) {
            return;
        }

        vdom.attrs = vdom.attrs || {};
        vdom.attrs.style = vdom.attrs.style || {};
        vdom.attrs.style['--group-color'] = firstColoredGroup.color();
    });
});
