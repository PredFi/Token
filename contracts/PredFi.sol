// SPDX-License-Identifier: MIT
// Compatible with OpenZeppelin Contracts ^5.5.0

pragma solidity ^0.8.27;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {ERC20Permit} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

contract PredFi is ERC20, ERC20Burnable, ERC20Permit {
    constructor() ERC20("PredFi", "PRFI") ERC20Permit("PredFi") {
        _mint(msg.sender, 1_500_000_000 * 10 ** decimals());
    }
}
