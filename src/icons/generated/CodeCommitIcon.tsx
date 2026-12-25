import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodeCommitIconLight as CodeCommitIconLightClassic, CodeCommitIconRegular as CodeCommitIconRegularClassic, CodeCommitIconSolid as CodeCommitIconSolidClassic, CodeCommitIconThin as CodeCommitIconThinClassic } from "../static/classic/c.js";
import { CodeCommitIconDefault as CodeCommitIconDefaultDuotone, CodeCommitIconLight as CodeCommitIconLightDuotone, CodeCommitIconRegular as CodeCommitIconRegularDuotone, CodeCommitIconThin as CodeCommitIconThinDuotone } from "../static/duotone/c.js";
import { CodeCommitIconLight as CodeCommitIconLightSharp, CodeCommitIconRegular as CodeCommitIconRegularSharp, CodeCommitIconSolid as CodeCommitIconSolidSharp, CodeCommitIconThin as CodeCommitIconThinSharp } from "../static/sharp/c.js";
import { CodeCommitIconLight as CodeCommitIconLightSharpDuotone, CodeCommitIconRegular as CodeCommitIconRegularSharpDuotone, CodeCommitIconSolid as CodeCommitIconSolidSharpDuotone, CodeCommitIconThin as CodeCommitIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodeCommitIconLightClassic,
    "regular": CodeCommitIconRegularClassic,
    "solid": CodeCommitIconSolidClassic,
    "thin": CodeCommitIconThinClassic,
  },
  "duotone": {
    "default": CodeCommitIconDefaultDuotone,
    "light": CodeCommitIconLightDuotone,
    "regular": CodeCommitIconRegularDuotone,
    "thin": CodeCommitIconThinDuotone,
  },
  "sharp": {
    "light": CodeCommitIconLightSharp,
    "regular": CodeCommitIconRegularSharp,
    "solid": CodeCommitIconSolidSharp,
    "thin": CodeCommitIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodeCommitIconLightSharpDuotone,
    "regular": CodeCommitIconRegularSharpDuotone,
    "solid": CodeCommitIconSolidSharpDuotone,
    "thin": CodeCommitIconThinSharpDuotone,
  },
};

export const CodeCommitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
