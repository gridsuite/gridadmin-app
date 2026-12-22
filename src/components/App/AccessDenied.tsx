/*
 * Copyright (c) 2026, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Alert, AlertTitle, Button, Container } from '@mui/material';
import { FormattedMessage } from 'react-intl';
import { type MuiStyles } from '@gridsuite/commons-ui';

const styles = {
    container: {
        marginTop: '70px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    retryLoginButton: {
        marginTop: '16px',
    },
} as const as MuiStyles;

type AccessDeniedProps = {
    userName?: string;
    onRetryLoginClick: () => void;
};

export default function AccessDenied({ userName, onRetryLoginClick }: Readonly<AccessDeniedProps>) {
    return (
        <Container maxWidth="sm" sx={styles.container}>
            <Alert severity="warning">
                <AlertTitle>
                    <FormattedMessage id="accessDenied.title" />
                </AlertTitle>
                <FormattedMessage id="accessDenied.message" values={{ userName }} />
            </Alert>
            <Button variant="contained" sx={styles.retryLoginButton} onClick={onRetryLoginClick}>
                <FormattedMessage id="accessDenied.retryLogin" />
            </Button>
        </Container>
    );
}
