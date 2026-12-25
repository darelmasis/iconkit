import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VaultIconLight as VaultIconLightClassic, VaultIconRegular as VaultIconRegularClassic, VaultIconSolid as VaultIconSolidClassic, VaultIconThin as VaultIconThinClassic } from "../static/classic/v.js";
import { VaultIconDefault as VaultIconDefaultDuotone, VaultIconLight as VaultIconLightDuotone, VaultIconRegular as VaultIconRegularDuotone, VaultIconThin as VaultIconThinDuotone } from "../static/duotone/v.js";
import { VaultIconLight as VaultIconLightSharp, VaultIconRegular as VaultIconRegularSharp, VaultIconSolid as VaultIconSolidSharp, VaultIconThin as VaultIconThinSharp } from "../static/sharp/v.js";
import { VaultIconLight as VaultIconLightSharpDuotone, VaultIconRegular as VaultIconRegularSharpDuotone, VaultIconSolid as VaultIconSolidSharpDuotone, VaultIconThin as VaultIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VaultIconLightClassic,
    "regular": VaultIconRegularClassic,
    "solid": VaultIconSolidClassic,
    "thin": VaultIconThinClassic,
  },
  "duotone": {
    "default": VaultIconDefaultDuotone,
    "light": VaultIconLightDuotone,
    "regular": VaultIconRegularDuotone,
    "thin": VaultIconThinDuotone,
  },
  "sharp": {
    "light": VaultIconLightSharp,
    "regular": VaultIconRegularSharp,
    "solid": VaultIconSolidSharp,
    "thin": VaultIconThinSharp,
  },
  "sharp-duotone": {
    "light": VaultIconLightSharpDuotone,
    "regular": VaultIconRegularSharpDuotone,
    "solid": VaultIconSolidSharpDuotone,
    "thin": VaultIconThinSharpDuotone,
  },
};

export const VaultIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
