import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OpossumIconLight as OpossumIconLightClassic, OpossumIconRegular as OpossumIconRegularClassic, OpossumIconSolid as OpossumIconSolidClassic, OpossumIconThin as OpossumIconThinClassic } from "../static/classic/o.js";
import { OpossumIconDefault as OpossumIconDefaultDuotone, OpossumIconLight as OpossumIconLightDuotone, OpossumIconRegular as OpossumIconRegularDuotone, OpossumIconThin as OpossumIconThinDuotone } from "../static/duotone/o.js";
import { OpossumIconLight as OpossumIconLightSharp, OpossumIconRegular as OpossumIconRegularSharp, OpossumIconSolid as OpossumIconSolidSharp, OpossumIconThin as OpossumIconThinSharp } from "../static/sharp/o.js";
import { OpossumIconLight as OpossumIconLightSharpDuotone, OpossumIconRegular as OpossumIconRegularSharpDuotone, OpossumIconSolid as OpossumIconSolidSharpDuotone, OpossumIconThin as OpossumIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OpossumIconLightClassic,
    "regular": OpossumIconRegularClassic,
    "solid": OpossumIconSolidClassic,
    "thin": OpossumIconThinClassic,
  },
  "duotone": {
    "default": OpossumIconDefaultDuotone,
    "light": OpossumIconLightDuotone,
    "regular": OpossumIconRegularDuotone,
    "thin": OpossumIconThinDuotone,
  },
  "sharp": {
    "light": OpossumIconLightSharp,
    "regular": OpossumIconRegularSharp,
    "solid": OpossumIconSolidSharp,
    "thin": OpossumIconThinSharp,
  },
  "sharp-duotone": {
    "light": OpossumIconLightSharpDuotone,
    "regular": OpossumIconRegularSharpDuotone,
    "solid": OpossumIconSolidSharpDuotone,
    "thin": OpossumIconThinSharpDuotone,
  },
};

export const OpossumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
