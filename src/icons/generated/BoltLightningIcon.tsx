import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoltLightningIconLight as BoltLightningIconLightClassic, BoltLightningIconRegular as BoltLightningIconRegularClassic, BoltLightningIconSolid as BoltLightningIconSolidClassic, BoltLightningIconThin as BoltLightningIconThinClassic } from "../static/classic/b.js";
import { BoltLightningIconLight as BoltLightningIconLightDuotone, BoltLightningIconRegular as BoltLightningIconRegularDuotone, BoltLightningIconThin as BoltLightningIconThinDuotone } from "../static/duotone/b.js";
import { BoltLightningIconLight as BoltLightningIconLightSharp, BoltLightningIconRegular as BoltLightningIconRegularSharp, BoltLightningIconSolid as BoltLightningIconSolidSharp, BoltLightningIconThin as BoltLightningIconThinSharp } from "../static/sharp/b.js";
import { BoltLightningIconLight as BoltLightningIconLightSharpDuotone, BoltLightningIconRegular as BoltLightningIconRegularSharpDuotone, BoltLightningIconThin as BoltLightningIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoltLightningIconLightClassic,
    "regular": BoltLightningIconRegularClassic,
    "solid": BoltLightningIconSolidClassic,
    "thin": BoltLightningIconThinClassic,
  },
  "duotone": {
    "light": BoltLightningIconLightDuotone,
    "regular": BoltLightningIconRegularDuotone,
    "thin": BoltLightningIconThinDuotone,
  },
  "sharp": {
    "light": BoltLightningIconLightSharp,
    "regular": BoltLightningIconRegularSharp,
    "solid": BoltLightningIconSolidSharp,
    "thin": BoltLightningIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoltLightningIconLightSharpDuotone,
    "regular": BoltLightningIconRegularSharpDuotone,
    "thin": BoltLightningIconThinSharpDuotone,
  },
};

export const BoltLightningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
