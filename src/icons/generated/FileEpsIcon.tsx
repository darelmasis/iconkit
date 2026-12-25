import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileEpsIconLight as FileEpsIconLightClassic, FileEpsIconRegular as FileEpsIconRegularClassic, FileEpsIconSolid as FileEpsIconSolidClassic, FileEpsIconThin as FileEpsIconThinClassic } from "../static/classic/f.js";
import { FileEpsIconDefault as FileEpsIconDefaultDuotone, FileEpsIconLight as FileEpsIconLightDuotone, FileEpsIconRegular as FileEpsIconRegularDuotone, FileEpsIconThin as FileEpsIconThinDuotone } from "../static/duotone/f.js";
import { FileEpsIconLight as FileEpsIconLightSharp, FileEpsIconRegular as FileEpsIconRegularSharp, FileEpsIconSolid as FileEpsIconSolidSharp, FileEpsIconThin as FileEpsIconThinSharp } from "../static/sharp/f.js";
import { FileEpsIconLight as FileEpsIconLightSharpDuotone, FileEpsIconRegular as FileEpsIconRegularSharpDuotone, FileEpsIconSolid as FileEpsIconSolidSharpDuotone, FileEpsIconThin as FileEpsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileEpsIconLightClassic,
    "regular": FileEpsIconRegularClassic,
    "solid": FileEpsIconSolidClassic,
    "thin": FileEpsIconThinClassic,
  },
  "duotone": {
    "default": FileEpsIconDefaultDuotone,
    "light": FileEpsIconLightDuotone,
    "regular": FileEpsIconRegularDuotone,
    "thin": FileEpsIconThinDuotone,
  },
  "sharp": {
    "light": FileEpsIconLightSharp,
    "regular": FileEpsIconRegularSharp,
    "solid": FileEpsIconSolidSharp,
    "thin": FileEpsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileEpsIconLightSharpDuotone,
    "regular": FileEpsIconRegularSharpDuotone,
    "solid": FileEpsIconSolidSharpDuotone,
    "thin": FileEpsIconThinSharpDuotone,
  },
};

export const FileEpsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
