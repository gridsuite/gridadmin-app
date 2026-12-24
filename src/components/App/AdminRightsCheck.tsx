/*
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useEffect, useState } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useIntl } from 'react-intl';
import { UserAdminSrv } from '../../services';

export type AdminCheckResult = {
    sub: string;
    isAdmin: boolean;
};

type AdminRightsCheckProps = {
    sub: string;
    onChecked: (result: AdminCheckResult) => void;
};

export default function AdminRightsCheck({ sub, onChecked }: Readonly<AdminRightsCheckProps>) {
    const intl = useIntl();
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        let ignoreResult = false;
        setError(null);
        UserAdminSrv.fetchIsUserAdmin(sub)
            .then((isAdmin) => {
                if (!ignoreResult) {
                    onChecked({ sub, isAdmin });
                }
            })
            .catch((reason) => {
                if (!ignoreResult) {
                    setError(reason);
                }
            });
        return () => {
            ignoreResult = true;
        };
    }, [sub, onChecked]);

    if (error !== null) {
        const details = [error.status && `HTTP ${error.status}`, error.message].filter(Boolean).join(' - ');
        throw new Error(`${intl.formatMessage({ id: 'adminRightsCheckError' })} (${details})`, { cause: error });
    }

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress />
        </Box>
    );
}
