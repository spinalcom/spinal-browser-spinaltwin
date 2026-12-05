/*
 * Copyright 2026 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */

import * as connector from 'spinal-core-connectorjs';

/**
 * The URL of the file of a Path (its server id): with the session for the hubs
 * that need it (spinal-core-connectorjs 2.6.0 and later, FileSystem.get_inst()),
 * else the URL as before. Never add s= here: hubs before 4.3.0 take a GET with
 * s= for a long poll.
 */
export function hubFileUrl(id) {
  try {
    if (typeof connector.pathFileUrl === 'function') return connector.pathFileUrl(id);
  } catch (e) {
    /* no connection yet, or no server id */
  }
  return `/sceen/_?u=${id}`;
}
